#!/usr/bin/env python
"""
Script to test the retrieval functionality with various content-based queries.
"""
from src.core.retrieval import search_collection

def test_retrieval_multiple_queries():
    """Test the retrieval function with multiple sample queries."""
    test_queries = [
        "Explain the gait cycle of a humanoid robot as mentioned in the textbook.",
        "What are the key characteristics of humanoid robots?",
        "Describe the history of humanoid robotics",
        "What is ASIMO robot?",
        "What are the safety measures for humanoid robots?",
        "Explain bipedal locomotion in robots"
    ]
    
    print("Testing retrieval with multiple content-based queries:\n")
    
    for i, query in enumerate(test_queries, 1):
        print(f"Query {i}: '{query}'")
        try:
            results = search_collection(query)
            print(f"  Number of results returned: {len(results)}")
            
            for j, hit in enumerate(results[:2]):  # Show top 2 results
                print(f"    Result {j+1}:")
                print(f"      Score: {hit.score}")
                if hit.payload:
                    text_preview = hit.payload.get('text', '')[:150]  # First 150 chars
                    source = hit.payload.get('metadata', {}).get('source_document_name', 'Unknown')
                    print(f"      Source: {source}")
                    print(f"      Text Preview: {text_preview}...")
                else:
                    print("      Payload: None")
            print()
                
        except Exception as e:
            print(f"  Error during retrieval test: {e}")
            import traceback
            traceback.print_exc()
        
    print("All retrieval tests completed!")

if __name__ == "__main__":
    test_retrieval_multiple_queries()