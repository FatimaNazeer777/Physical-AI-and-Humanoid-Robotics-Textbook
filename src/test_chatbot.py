import requests
import json

API_URL = "http://127.0.0.1:8000/api/ask"

def ask_question(question: str):
    headers = {"Content-Type": "application/json"}
    payload = {"question": question}
    
    print(f"\n--- Asking: '{question}' ---")
    try:
        response = requests.post(API_URL, headers=headers, data=json.dumps(payload))
        response.raise_for_status() # Raise an exception for HTTP errors (4xx or 5xx) 
        
        json_response = response.json()
        print("Answer:", json_response.get("answer"))
        sources = json_response.get("sources", [])
        if sources:
            print("Sources:")
            for source in sources:
                print(f"  - Location: {source.get('location')}")
                print(f"    Text: {source.get('text')[:100]}...") # Print first 100 chars of source text
        else:
            print("No sources provided.")
            
    except requests.exceptions.RequestException as e:
        print(f"Error asking question: {e}")
        if hasattr(e, 'response') and e.response is not None:
            print(f"Response content: {e.response.text}")

if __name__ == "__main__":
    # Book-related question (should use Qdrant)
    ask_question("What is the main topic of chapter 1?")
    
    # General question (should fallback to LLM)
    ask_question("What is TypeScript?")

    # Another book-related question
    ask_question("Can you tell me about the tutorial basics?")

