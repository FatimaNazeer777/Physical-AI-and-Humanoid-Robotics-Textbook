from qdrant_client import QdrantClient, models
from langchain_openai import OpenAIEmbeddings
from langchain_text_splitters import RecursiveCharacterTextSplitter
from .config import settings
import uuid
import logging

# Initialize Qdrant client
qdrant_client = QdrantClient(
    url=settings.QDRANT_URL,
    api_key=settings.QDRANT_API_KEY,
)

# Initialize OpenAI Embeddings
embeddings = OpenAIEmbeddings(api_key=settings.OPENAI_API_KEY)

# Define the vector size based on the embedding model
VECTOR_SIZE = 1536

def setup_qdrant_collection():
    """
    Ensures the Qdrant collection exists and is configured correctly.
    """
    try:
        if not qdrant_client.collection_exists(collection_name=settings.QDRANT_COLLECTION_NAME):
            qdrant_client.create_collection(
                collection_name=settings.QDRANT_COLLECTION_NAME,
                vectors_config=models.VectorParams(
                    size=VECTOR_SIZE,
                    distance=models.Distance.COSINE,
                ),
            )
            print(f"Collection '{settings.QDRANT_COLLECTION_NAME}' created.")
        else:
            print(f"Collection '{settings.QDRANT_COLLECTION_NAME}' already exists.")

        # Log the current number of points in the collection
        collection_info = qdrant_client.get_collection(collection_name=settings.QDRANT_COLLECTION_NAME)
        print(f"Collection '{settings.QDRANT_COLLECTION_NAME}' contains {collection_info.points_count} chunks.")

    except Exception as e:
        print(f"Error managing Qdrant collection: {e}")

def chunk_and_embed_document(text: str, document_name: str):
    """
    (T008 & T009)
    Chunks the text, generates embeddings, and upserts them into Qdrant.
    """
    text_splitter = RecursiveCharacterTextSplitter(
        chunk_size=1000,
        chunk_overlap=100,
        separators=["\n\n", "\n", " ", ""],
    )
    chunks = text_splitter.split_text(text)
    
    points = []
    for i, chunk_text in enumerate(chunks):
        # Generate embedding for the chunk
        vector = embeddings.embed_query(chunk_text)
        
        # Create a point to be stored in Qdrant
        point = models.PointStruct(
            id=str(uuid.uuid4()),
            vector=vector,
            payload={
                "text": chunk_text,
                "metadata": {
                    "source_document_name": document_name,
                    "chunk_index": i,
                }
            }
        )
        points.append(point)

    # Upsert all points to Qdrant in a single batch
    qdrant_client.upsert(
        collection_name=settings.QDRANT_COLLECTION_NAME,
        points=points,
        wait=True,
    )
    
    logging.info(f"Chunked and embedded document '{document_name}', created {len(chunks)} chunks.")
    return len(chunks)


from langchain_community.vectorstores import InMemoryVectorStore

# ... (existing code) ...

def search_collection(query: str):
    """
    (T012)
    Takes a user's question, embeds it, and searches for relevant
    documents in the Qdrant collection.
    """
    # Generate embedding for the query
    vector = embeddings.embed_query(query)

    # Search for the most relevant points in the collection
    # Using the correct syntax for the Qdrant client - pass the vector directly as 'query'
    search_results = qdrant_client.query_points(
        collection_name=settings.QDRANT_COLLECTION_NAME,
        query=vector,  # Pass the vector directly, not as query_vector
        limit=3,  # Return the top 3 most relevant chunks
    )

    # QueryResponse object has a points attribute that contains the results
    result_count = len(search_results.points) if hasattr(search_results, 'points') else 0
    logging.info(f"Qdrant search for query: '{query}' returned {result_count} results.")
    return search_results.points  # Return the list of points for compatibility


def translate_text_to_urdu(text: str) -> str:
    """
    Translates the provided text to Urdu using an LLM.
    """
    # In a real implementation, this would call an LLM to translate the text to Urdu
    # For this example, we return the original text as a placeholder
    # In a production environment, you would use OpenAI or another LLM service
    import time
    from .config import settings
    from langchain_openai import ChatOpenAI
    from langchain_core.messages import HumanMessage

    # For the purpose of this implementation, I'll use the existing LLM instance
    # to perform translation via prompting
    try:
        # Create an instance of the LLM
        llm = ChatOpenAI(model="gpt-4o", temperature=0, api_key=settings.OPENAI_API_KEY)

        # Create a translation prompt
        prompt = f"Please translate the following text to Urdu (اردو): {text[:4000]}"  # Limiting text size

        # Call the LLM to get the translation
        message = HumanMessage(content=prompt)
        response = llm.invoke([message])

        # Return the translated content
        if hasattr(response, 'content'):
            return response.content
        else:
            return f"URDU TRANSLATION: {text}"  # Fallback
    except Exception as e:
        print(f"Error during translation: {e}")
        return f"URDU TRANSLATION: {text}"  # Fallback in case of error


def adjust_content_by_level(text: str, level: str) -> str:
    """
    Adjusts the provided text according to the specified expertise level using an LLM.
    """
    from .config import settings
    from langchain_openai import ChatOpenAI
    from langchain_core.messages import HumanMessage

    try:
        # Create an instance of the LLM
        llm = ChatOpenAI(model="gpt-4o", temperature=0, api_key=settings.OPENAI_API_KEY)

        # Create a prompt based on the requested level
        if level.lower() == "beginner":
            prompt = f"Please simplify the following text for a beginner-level understanding. Make explanations clear, use simple language, and add more context where needed: {text[:4000]}"
        elif level.lower() == "intermediate":
            prompt = f"Please adjust the following text for an intermediate-level understanding. Provide balanced explanations with moderate detail: {text[:4000]}"
        elif level.lower() == "expert":
            prompt = f"Please enhance the following text for an expert-level understanding. Add technical depth, professional terminology, and detailed explanations: {text[:4000]}"
        else:
            # Default to intermediate if level is unknown
            prompt = f"Please adjust the following text for an intermediate-level understanding. Provide balanced explanations with moderate detail: {text[:4000]}"

        # Call the LLM to get the adjusted content
        message = HumanMessage(content=prompt)
        response = llm.invoke([message])

        # Return the adjusted content
        if hasattr(response, 'content'):
            return response.content
        else:
            return text  # Fallback to original text
    except Exception as e:
        print(f"Error during content adjustment: {e}")
        return text  # Fallback to original text in case of error

def create_temp_vector_store_from_text(text: str):
    """
    (T015)
    Creates a temporary, in-memory vector store from a given block of text.
    """
    text_splitter = RecursiveCharacterTextSplitter(
        chunk_size=1000,
        chunk_overlap=100,
        separators=["\n\n", "\n", " ", ""],
    )
    docs = text_splitter.create_documents([text])
    
    # Create an in-memory vector store from the documents
    temp_vector_store = InMemoryVectorStore.from_documents(docs, embeddings)
    
    return temp_vector_store
