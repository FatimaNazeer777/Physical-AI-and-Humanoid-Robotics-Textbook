from fastapi import APIRouter, UploadFile, File, HTTPException
import shutil
from pathlib import Path
import traceback
import json
from src.core.retrieval import chunk_and_embed_document
from src.core.agent import run_agent_query, run_agent_on_selected_text
from src.api.schemas import AskRequest, AskSelectedRequest, AnswerResponse, Source

router = APIRouter()

def sanitize_filename(filename: str) -> str:
    """
    Basic filename sanitization to prevent path traversal attacks.
    """
    return Path(filename).name

@router.post("/embed-document", tags=["Document Ingestion"])
async def embed_document(file: UploadFile = File(...)):
    """
    Uploads a .txt document, processes it, and stores it for querying.
    """
    if file.content_type != "text/plain":
        raise HTTPException(status_code=400, detail="Invalid file type. Only .txt files are accepted.")

    sanitized = sanitize_filename(file.filename)

    try:
        # Read the content of the uploaded file
        contents = await file.read()
        text = contents.decode("utf-8")

        # Process and store the document
        num_chunks = chunk_and_embed_document(text=text, document_name=sanitized)

        return {
            "message": f"Document '{sanitized}' processed successfully. {num_chunks} chunks were created and stored."
        }

    except Exception as e:
        # Generic error handling for any part of the process
        raise HTTPException(status_code=500, detail=f"An error occurred: {str(e)}")

@router.post("/ask", tags=["Q&A"], response_model=AnswerResponse)
async def ask_question(request: AskRequest):
    """
    Receives a question and returns a source-referenced answer
    based on the full content of the ingested textbook.
    """
    try:
        agent_response = run_agent_query(request.question)

        final_answer = agent_response.get("output", "Could not determine an answer.")

        sources = []
        if 'intermediate_steps' in agent_response:
            for step in agent_response['intermediate_steps']:
                # Each step is typically (AgentAction, observation)
                if isinstance(step, tuple) and len(step) == 2:
                    agent_action, observation = step
                    if hasattr(agent_action, 'tool') and agent_action.tool == "textbook_retriever":
                        try:
                            # The observation from textbook_retriever is a JSON string of Qdrant search results
                            retrieval_results = json.loads(observation)
                            for result in retrieval_results:
                                if 'payload' in result and 'text' in result['payload']:
                                    source_text = result['payload']['text']
                                    source_location = result['payload']['metadata'].get('source_document_name', 'Unknown Source')
                                    sources.append(Source(text=source_text, location=f"[From {source_location}]"))
                        except json.JSONDecodeError:
                            # Handle cases where observation is not a valid JSON string
                            print(f"Warning: Could not decode JSON from textbook_retriever observation: {observation}")
                        except Exception as e:
                            print(f"Error processing textbook_retriever observation: {e}")


        return AnswerResponse(answer=final_answer, sources=sources)

    except Exception as e:
        traceback.print_exc() # Print the full traceback to stderr
        raise HTTPException(status_code=500, detail=f"An error occurred during agent execution: {str(e)}")


@router.post("/ask-selected", tags=["Q&A"], response_model=AnswerResponse)
async def ask_selected_question(request: AskSelectedRequest):
    """
    Receives a question and a block of text, returning a source-referenced
    answer based only on the provided text.
    """
    try:
        agent_response = run_agent_on_selected_text(request.question, request.selected_text)

        final_answer = agent_response.get("output", "Could not determine an answer from the selected text.")

        # Similar to /ask, a more robust implementation would parse intermediate steps
        sources = []
        if 'intermediate_steps' in agent_response:
             for step in agent_response['intermediate_steps']:
                observation = step[1] if len(step) > 1 else ""
                if isinstance(observation, list):
                    for doc in observation:
                         sources.append(Source(text=doc.page_content, location="[From Selected Text]"))

        return AnswerResponse(answer=final_answer, sources=sources)

    except Exception as e:
        raise HTTPException(status_code=500, detail=f"An error occurred during agent execution: {str(e)}")


from pydantic import BaseModel

class TranslationRequest(BaseModel):
    text: str

class PersonalizeContentRequest(BaseModel):
    text: str
    level: str  # "beginner", "intermediate", or "expert"

@router.post("/translate-to-urdu", tags=["Translation"])
async def translate_to_urdu(request: TranslationRequest):
    """
    Translates the provided text to Urdu using an LLM.
    """
    try:
        from src.core.retrieval import translate_text_to_urdu

        if not request.text:
            raise HTTPException(status_code=400, detail="Text parameter is required")

        urdu_translation = translate_text_to_urdu(request.text)

        return {"translated_text": urdu_translation}

    except Exception as e:
        raise HTTPException(status_code=500, detail=f"An error occurred during translation: {str(e)}")

@router.post("/personalize-content", tags=["Personalization"])
async def personalize_content(request: PersonalizeContentRequest):
    """
    Adjusts the provided text according to the specified expertise level (beginner, intermediate, expert) using an LLM.
    """
    try:
        from src.core.retrieval import adjust_content_by_level

        if not request.text or not request.level:
            raise HTTPException(status_code=400, detail="Both text and level parameters are required")

        if request.level.lower() not in ["beginner", "intermediate", "expert"]:
            raise HTTPException(status_code=400, detail="Level must be one of: beginner, intermediate, expert")

        adjusted_content = adjust_content_by_level(request.text, request.level.lower())

        return {"adjusted_content": adjusted_content}

    except Exception as e:
        raise HTTPException(status_code=500, detail=f"An error occurred during content personalization: {str(e)}")
