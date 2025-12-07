#!/usr/bin/env python
"""
Script to experiment with different ways to call query_points method.
"""
from src.core.config import settings
from src.core.retrieval import qdrant_client, embeddings

def experiment_with_query_points():
    """Try various parameter formats for query_points."""
    test_vector = embeddings.embed_query("test query")
    
    # Try different approaches based on Qdrant documentation
    print("Testing different query_points syntaxes...")
    
    # Try 1: Using the new syntax with QueryStruct
    try:
        from qdrant_client.http import models
        print("Trying with VectorQuery...")
        result = qdrant_client.query_points(
            collection_name=settings.QDRANT_COLLECTION_NAME,
            query=test_vector,  # Just pass the vector directly
            limit=1
        )
        print("Success with vector directly!")
        return
    except Exception as e:
        print(f"Failed with vector directly: {e}")
    
    # Try 2: Maybe using a different parameter name or format
    try:
        print("Trying with vector passed differently...")
        search_result = qdrant_client.query(
            collection_name=settings.QDRANT_COLLECTION_NAME,
            query_vector=test_vector,
            limit=1
        )
        print("Success with 'query' method!")
        return
    except Exception as e:
        print(f"Failed with 'query' method: {e}")
    
    print("No method worked as expected. Let's try the search method with a different approach.")

    try:
        # Try using the low-level search_points method
        result = qdrant_client.search_points(
            models.SearchRequest(
                collection_name=settings.QDRANT_COLLECTION_NAME,
                vector=test_vector,
                limit=1
            )
        )
        print("Success with SearchRequest!")
        return
    except Exception as e:
        print(f"Failed with SearchRequest: {e}")
        
    print("All attempts failed.")

if __name__ == "__main__":
    experiment_with_query_points()