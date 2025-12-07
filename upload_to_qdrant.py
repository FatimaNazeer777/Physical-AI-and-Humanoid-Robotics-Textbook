#!/usr/bin/env python
"""
Script to generate embeddings for all chunks and upload them to Qdrant.
"""
from langchain_text_splitters import RecursiveCharacterTextSplitter
import uuid
from src.core.config import settings
from src.core.retrieval import qdrant_client, embeddings
from qdrant_client import models
import time

def chunk_and_upload_textbook():
    """Chunk the textbook, generate embeddings, and upload to Qdrant."""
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
    
    # Prepare points for Qdrant
    points = []
    for i, chunk_text in enumerate(chunks):
        print(f"Processing chunk {i+1}/{len(chunks)} - {len(chunk_text)} characters")
        
        # Generate embedding for the chunk
        vector = embeddings.embed_query(chunk_text)

        # Create a point to be stored in Qdrant
        point = models.PointStruct(
            id=str(uuid.uuid4()),
            vector=vector,
            payload={
                "text": chunk_text,
                "metadata": {
                    "source_document_name": "textbook.txt",
                    "chunk_index": i,
                    "chunk_size": len(chunk_text)
                }
            }
        )
        points.append(point)
    
    print(f"Generated {len(points)} points with embeddings")
    
    # Upsert points to Qdrant in smaller batches to avoid timeout
    print("Uploading chunks to Qdrant in batches...")
    start_time = time.time()

    batch_size = 10  # Upload in batches of 10
    total_uploaded = 0

    for i in range(0, len(points), batch_size):
        batch = points[i:i + batch_size]
        print(f"Uploading batch {i//batch_size + 1}/{(len(points)-1)//batch_size + 1} ({len(batch)} points)...")

        qdrant_client.upsert(
            collection_name=settings.QDRANT_COLLECTION_NAME,
            points=batch,
            wait=True,
        )

        total_uploaded += len(batch)
        print(f"  Uploaded {len(batch)} points in this batch. Total: {total_uploaded}/{len(points)}")

    end_time = time.time()

    print(f"Successfully uploaded {total_uploaded} chunks to Qdrant in {end_time - start_time:.2f} seconds")

    return total_uploaded

if __name__ == "__main__":
    num_uploaded = chunk_and_upload_textbook()
    print(f"\nEmbedding and upload completed! Total chunks uploaded: {num_uploaded}")