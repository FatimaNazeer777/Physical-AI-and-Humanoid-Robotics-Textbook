#!/usr/bin/env python
"""
Script to check the Qdrant collection status and verify if book chunks are stored.
"""
import sys
from src.core.config import settings
from src.core.retrieval import qdrant_client

def check_qdrant_collection():
    """Check if the Qdrant collection exists and has points."""
    try:
        # Check if collection exists
        collection_exists = qdrant_client.collection_exists(collection_name=settings.QDRANT_COLLECTION_NAME)
        print(f"Collection '{settings.QDRANT_COLLECTION_NAME}' exists: {collection_exists}")
        
        if collection_exists:
            # Get collection information
            collection_info = qdrant_client.get_collection(collection_name=settings.QDRANT_COLLECTION_NAME)
            print(f"Collection points count: {collection_info.points_count}")
            print(f"Collection config: {collection_info.config}")
            
            # If there are points, get a few samples
            if collection_info.points_count > 0:
                print("\nRetrieving sample points from the collection...")
                # Retrieve first 3 points for inspection
                points, next_page = qdrant_client.scroll(
                    collection_name=settings.QDRANT_COLLECTION_NAME,
                    limit=3,
                    with_payload=True,
                    with_vectors=False
                )

                for i, point in enumerate(points):
                    print(f"\nSample Point {i+1}:")
                    print(f"  ID: {point.id}")
                    if point.payload:
                        text_preview = point.payload.get('text', '')[:100]  # First 100 chars
                        source = point.payload.get('metadata', {}).get('source_document_name', 'Unknown')
                        print(f"  Source: {source}")
                        print(f"  Text Preview: {text_preview}...")
                    else:
                        print("  Payload: None")
            else:
                print("Collection is empty. You need to ingest documents first.")
        else:
            print(f"Collection '{settings.QDRANT_COLLECTION_NAME}' does not exist.")
            print("You need to start the FastAPI application first to create it.")
        
    except Exception as e:
        print(f"Error checking Qdrant collection: {e}")
        import traceback
        traceback.print_exc()
        return False
    
    return True

if __name__ == "__main__":
    print("Checking Qdrant collection status...")
    check_qdrant_collection()