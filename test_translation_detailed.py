import requests

def test_translation_api_detailed():
    url = "http://localhost:8000/api/translate-to-urdu"
    
    # Test with the exact same format as the frontend
    test_content = "Hello, this is a test of the translation functionality in a chapter."
    
    payload = {
        "text": test_content
    }
    
    headers = {
        "Content-Type": "application/json"
    }
    
    try:
        print("Sending request to:", url)
        print("Payload:", payload)
        
        response = requests.post(url, json=payload, headers=headers)
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.text}")
        
        if response.status_code == 200:
            print("Translation API is working correctly!")
        else:
            print(f"Error: {response.status_code} - {response.text}")
    except requests.exceptions.ConnectionError:
        print("Could not connect to the API. Is the server running?")
    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    test_translation_api_detailed()