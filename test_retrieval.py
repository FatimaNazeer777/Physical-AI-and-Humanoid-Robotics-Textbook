#!/usr/bin/env python
"""
Script to test the retrieval functionality directly.
"""
from src.core.retrieval import search_collection

def test_retrieval():
    """Test the retrieval function directly with a sample query."""
    test_query = "Explain the gait cycle of a humanoid robot as mentioned in the textbook."
    
    print(f"Testing retrieval with query: '{test_query}'")
    
    try:
        results = search_collection(test_query)
        print(f"Number of results returned: {len(results)}")
        
        for i, hit in enumerate(results):
            print(f"\nResult {i+1}:")
            print(f"  Score: {hit.score}")
            if hit.payload:
                text_preview = hit.payload.get('text', '')[:200]  # First 200 chars
                source = hit.payload.get('metadata', {}).get('source_document_name', 'Unknown')
                print(f"  Source: {source}")
                print(f"  Text Preview: {text_preview}...")
            else:
                print("  Payload: None")
                
        print("\nRetrieval test completed successfully!")
        return True
        
    except Exception as e:
        print(f"Error during retrieval test: {e}")
        import traceback
        traceback.print_exc()
        return False

if __name__ == "__main__":
    test_retrieval()