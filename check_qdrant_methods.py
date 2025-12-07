#!/usr/bin/env python
"""
Script to check what search methods are available in the Qdrant client.
"""
from src.core.config import settings
from src.core.retrieval import qdrant_client, embeddings

def check_available_methods():
    """Check what search methods are available."""
    print("Available methods in qdrant_client:")
    methods = [method for method in dir(qdrant_client) if 'search' in method.lower() or 'query' in method.lower()]
    for method in methods:
        print(f"  - {method}")
    
    # Let's also try to use the search method with the proper syntax for different versions
    print("\nTesting search functionality...")
    test_vector = embeddings.embed_query("test query")
    
    # Try different methods
    try:
        # Method 1: search
        print("Trying search method...")
        result = qdrant_client.search(
            collection_name=settings.QDRANT_COLLECTION_NAME,
            query_vector=test_vector,
            limit=1
        )
        print("search method worked!")
        return
    except AttributeError:
        print("search method not available")
    
    try:
        # Method 2: search_points
        print("Trying search_points method...")
        result = qdrant_client.search_points(
            collection_name=settings.QDRANT_COLLECTION_NAME,
            query_vector=test_vector,
            limit=1
        )
        print("search_points method worked!")
        return
    except AttributeError:
        print("search_points method not available")
        
    try:
        # Method 3: query_points
        print("Trying query_points method...")
        result = qdrant_client.query_points(
            collection_name=settings.QDRANT_COLLECTION_NAME,
            query_vector=test_vector,
            limit=1
        )
        print("query_points method worked!")
        return
    except Exception as e:
        print(f"query_points method failed with error: {e}")
    
    print("No search method worked with the expected parameters.")

if __name__ == "__main__":
    check_available_methods()