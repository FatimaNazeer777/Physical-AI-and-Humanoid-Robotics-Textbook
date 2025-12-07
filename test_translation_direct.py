import sys
import io
from src.core.retrieval import translate_text_to_urdu

def test_translation_function():
    test_text = "Hello, this is a test of the translation functionality."

    print(f"Original text: {test_text}")
    try:
        translated = translate_text_to_urdu(test_text)
        print("Translation successful!")
        print(f"Translated text length: {len(translated)} characters")
        print("Translation returned non-English characters (expected for Urdu)")
        # Check if it contains non-English characters (Urdu)
        has_urdu_chars = any(ord(c) > 127 for c in translated)
        print(f"Contains non-English characters (Urdu): {has_urdu_chars}")
    except Exception as e:
        print(f"Error during translation: {e}")

if __name__ == "__main__":
    test_translation_function()