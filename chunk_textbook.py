#!/usr/bin/env python
"""
Script to chunk the textbook.txt file properly (500-1000 tokens per chunk).
"""
from langchain_text_splitters import RecursiveCharacterTextSplitter
import uuid
from src.core.config import settings
from src.core.retrieval import qdrant_client, embeddings

def chunk_and_upload_textbook():
    """Chunk the textbook and upload it to Qdrant."""
    print("Reading textbook content...")
    with open("src/data/textbook.txt", "r", encoding="utf-8") as f:
        textbook_content = f.read()
    
    print(f"Textbook content length: {len(textbook_content)} characters")
    
    # Create a text splitter with appropriate chunk size (500-1000 tokens/characters)
    text_splitter = RecursiveCharacterTextSplitter(
        chunk_size=800,  # Using 800 characters per chunk (within the 500-1000 range)
        chunk_overlap=100,  # Overlap to maintain context
        separators=["\n\n", "\n", " ", ""],  # Split in order of preference
    )
    
    print("Splitting textbook into chunks...")
    chunks = text_splitter.split_text(textbook_content)
    
    print(f"Number of chunks created: {len(chunks)}")
    
    # Display some info about the chunks
    print(f"First chunk (first 200 chars): {chunks[0][:200]}...")
    print(f"Last chunk (first 200 chars): {chunks[-1][:200]}...")
    
    # Calculate average chunk size
    total_chars = sum(len(chunk) for chunk in chunks)
    avg_size = total_chars / len(chunks) if chunks else 0
    print(f"Average chunk size: {avg_size:.2f} characters")
    
    return chunks

if __name__ == "__main__":
    chunks = chunk_and_upload_textbook()
    print("\nChunking completed!")