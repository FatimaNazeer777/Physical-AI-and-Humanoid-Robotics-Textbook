import requests

def test_translation_api():
    url = "http://localhost:8000/api/translate-to-urdu"
    
    # Test data
    test_text = "Hello, this is a test of the translation functionality."
    
    payload = {
        "text": test_text
    }
    
    try:
        response = requests.post(url, json=payload)
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.json()}")
    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    test_translation_api()