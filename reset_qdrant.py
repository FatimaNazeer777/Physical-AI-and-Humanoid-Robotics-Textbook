#!/usr/bin/env python
"""
Script to delete existing Qdrant collection and recreate a clean one.
"""
from src.core.config import settings
from src.core.retrieval import qdrant_client

def reset_qdrant_collection():
    """Delete the existing Qdrant collection and create a new clean one."""
    try:
        print(f"Checking if collection '{settings.QDRANT_COLLECTION_NAME}' exists...")
        collection_exists = qdrant_client.collection_exists(collection_name=settings.QDRANT_COLLECTION_NAME)
        
        if collection_exists:
            print(f"Deleting existing collection '{settings.QDRANT_COLLECTION_NAME}'...")
            qdrant_client.delete_collection(collection_name=settings.QDRANT_COLLECTION_NAME)
            print("Collection deleted successfully.")
        else:
            print(f"Collection '{settings.QDRANT_COLLECTION_NAME}' does not exist yet.")
        
        # Recreate the collection
        print(f"Creating new collection '{settings.QDRANT_COLLECTION_NAME}'...")
        from qdrant_client import models
        
        qdrant_client.create_collection(
            collection_name=settings.QDRANT_COLLECTION_NAME,
            vectors_config=models.VectorParams(
                size=1536,  # OpenAI embedding size
                distance=models.Distance.COSINE,
            ),
        )
        print("New collection created successfully!")
        
        # Verify the collection
        collection_info = qdrant_client.get_collection(collection_name=settings.QDRANT_COLLECTION_NAME)
        print(f"New collection info: points_count={collection_info.points_count}")
        
        return True
    except Exception as e:
        print(f"Error resetting Qdrant collection: {e}")
        import traceback
        traceback.print_exc()
        return False

if __name__ == "__main__":
    print("Resetting Qdrant collection...")
    reset_qdrant_collection()