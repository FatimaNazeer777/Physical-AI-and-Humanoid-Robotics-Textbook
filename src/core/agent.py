from langchain_core.tools import Tool
from langchain_openai import ChatOpenAI
from langchain_core.messages import HumanMessage
from langchain_core.runnables import RunnablePassthrough
from langchain_core.tools import tool
from langchain.agents import create_agent
import json
from src.core.retrieval import search_collection, create_temp_vector_store_from_text
from src.core.config import settings

# Initialize the LLM
llm = ChatOpenAI(model="gpt-4o", temperature=0, api_key=settings.OPENAI_API_KEY)

# Define the retrieval tool using the @tool decorator
@tool
def textbook_retriever(query: str) -> str:
    """Useful for answering questions about the textbook content. Input should be a user's question."""
    results = search_collection(query)
    # Convert Qdrant search results to a JSON string for consistent parsing
    formatted_results = []
    for hit in results:
        payload = hit.payload
        if 'text' in payload and 'metadata' in payload:
            formatted_results.append({
                "text": payload['text'],
                "metadata": {
                    "source_document_name": payload['metadata'].get('source_document_name', 'Unknown Document'),
                    "chunk_index": payload['metadata'].get('chunk_index', 'Unknown Chunk')
                }
            })
    return json.dumps(formatted_results)

tools = [textbook_retriever]

# Create a simple function to run the agent
def run_agent_query(query: str) -> dict:
    """
    Runs the agent with a given query and returns the response.
    It utilizes the textbook_retriever tool if relevant, or falls back to direct LLM response.
    """
    print("Debug: Entering run_agent_query function.")

    # Create the agent using the new LangChain API
    agent_graph = create_agent(
        model=llm,
        tools=tools,
        system_prompt="You are a helpful assistant. Use the tools to answer the question. Respond directly to the user."
    )

    print(f"Debug: Query received: {query}")
    # Prepare the input for the agent
    inputs = {
        "messages": [HumanMessage(content=query)]
    }

    # Invoke the agent graph
    final_state = None
    for state in agent_graph.stream(inputs, stream_mode="values"):
        final_state = state

    # Extract the final answer from the last message
    if final_state and "messages" in final_state:
        messages = final_state["messages"]
        if messages:
            # Get the last message which should contain the final answer
            last_message = messages[-1]
            if hasattr(last_message, 'content'):
                final_answer = last_message.content
            else:
                final_answer = str(last_message)
        else:
            final_answer = "Could not determine an answer."
    else:
        final_answer = "Could not determine an answer."

    print(f"Debug: Final answer: {final_answer}")

    # Extract intermediate steps from the messages
    # In the new system, tool calls and their results are part of the message history
    intermediate_steps = []
    if final_state and "messages" in final_state:
        messages = final_state["messages"]
        for msg in messages:
            # Look for tool calls and their results in the message history
            if hasattr(msg, 'tool_calls') and msg.tool_calls:
                # This message contains tool calls
                intermediate_steps.append((msg, None))  # Agent action
            elif hasattr(msg, 'name') and hasattr(msg, 'content'):  # This is a tool response
                # This message is the result of a tool call
                if intermediate_steps:
                    # Update the last step with the tool result
                    last_step = intermediate_steps[-1]
                    if isinstance(last_step, tuple) and len(last_step) == 2:
                        intermediate_steps[-1] = (last_step[0], msg.content)

    print(f"Debug: Extracted intermediate_steps: {len(intermediate_steps)} steps")

    return {"output": final_answer, "intermediate_steps": intermediate_steps}

def run_agent_on_selected_text(query: str, text: str) -> dict:
    """
    Runs a query against a specific block of text using a temporary tool.
    """
    # Create a temporary vector store from the user-provided text
    temp_vector_store = create_temp_vector_store_from_text(text)
    temp_retriever = temp_vector_store.as_retriever()

    # Define a temporary tool for this specific text
    @tool
    def selected_text_retriever(query: str) -> str:
        """Useful for answering questions about the provided text snippet. Input should be a user's question."""
        docs = temp_retriever.get_relevant_documents(query)
        return " ".join([doc.page_content for doc in docs])

    # Create the agent using the new LangChain API
    agent_graph = create_agent(
        model=llm,
        tools=[selected_text_retriever],
        system_prompt="You are a helpful assistant. Use the tools to answer the question. Respond directly to the user."
    )

    # Prepare the input for the agent
    inputs = {
        "messages": [HumanMessage(content=query)]
    }

    # Invoke the agent graph
    final_state = None
    for state in agent_graph.stream(inputs, stream_mode="values"):
        final_state = state

    # Extract the final answer from the last message
    if final_state and "messages" in final_state:
        messages = final_state["messages"]
        if messages:
            # Get the last message which should contain the final answer
            last_message = messages[-1]
            if hasattr(last_message, 'content'):
                final_answer = last_message.content
            else:
                final_answer = str(last_message)
        else:
            final_answer = "Could not determine an answer."
    else:
        final_answer = "Could not determine an answer."

    return {"output": final_answer}