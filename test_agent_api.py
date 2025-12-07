#!/usr/bin/env python
"""
Test script to figure out the correct usage of the LangChain agents API
"""
import sys
import os

# Add the project directory to path
sys.path.insert(0, os.path.abspath('.'))

from langchain_core.tools import tool
from langchain_openai import ChatOpenAI
from src.core.config import settings

# Define a simple test tool
@tool
def test_tool(query: str) -> str:
    """A simple test tool"""
    return f"Test response for: {query}"

tools = [test_tool]

def test_agent_creation():
    print("Creating LLM...")
    llm = ChatOpenAI(model="gpt-4o", temperature=0, api_key=settings.OPENAI_API_KEY)
    
    print("Creating agent using new API...")
    from langchain.agents import create_agent
    
    graph = create_agent(
        model=llm,
        tools=tools,
        system_prompt="You are a helpful assistant that must use tools when appropriate."
    )
    
    print(f"Graph type: {type(graph)}")
    
    # Test the agent with inputs
    inputs = {"messages": [{"role": "user", "content": "What is the weather?"}]}
    
    print("Invoking the agent...")
    try:
        for chunk in graph.stream(inputs, stream_mode="values"):
            print(f"Chunk: {chunk}")
    except Exception as e:
        print(f"Error during streaming: {e}")
        import traceback
        traceback.print_exc()

if __name__ == "__main__":
    test_agent_creation()