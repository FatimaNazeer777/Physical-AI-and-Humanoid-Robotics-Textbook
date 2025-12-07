import os
import re
import requests

def clean_mdx_content(mdx_content: str) -> str:
    """
    Cleans MDX content by removing front matter, JSX components, Docusaurus directives,
    and converting basic Markdown to plain text.
    """
    lines = mdx_content.split('\n')
    cleaned_lines = []
    
    in_front_matter = False
    in_jsx_component = False

    for line in lines:
        # Remove Docusaurus front matter
        if line.strip() == '---':
            in_front_matter = not in_front_matter
            continue
        if in_front_matter:
            continue

        # Remove import statements for JSX components
        if line.strip().startswith('import '):
            continue

        # Simple heuristic to detect and remove JSX component lines
        # This will remove lines that *start* with a tag, but not inline JSX
        if re.match(r'^\s*<[A-Z][a-zA-Z0-9]*.*?>', line):
            in_jsx_component = True
            continue
        if in_jsx_component and re.match(r'^\s*</[A-Z][a-zA-Z0-9]*.*?>', line):
            in_jsx_component = False
            continue
        if in_jsx_component:
            continue

        # Remove Docusaurus admonitions (:::info, :::caution, etc.)
        if line.strip().startswith(':::') or line.strip() == ':::':
            continue

        # Remove code blocks (simple check for now)
        if line.strip().startswith('```'):
            continue
        
        # Convert Markdown headings to plain text
        line = re.sub(r'#+\s*', '', line)
        # Remove bold/italic markdown
        line = re.sub(r'(\*\*|__)(.*?)\1', r'\2', line)
        line = re.sub(r'(\*|_)(.*?)\1', r'\2', line)
        # Remove links: [text](url)
        line = re.sub(r'\[(.*?)\]\(.*\)', r'\1', line)
        # Remove images: ![alt text](url)
        line = re.sub(r'!\\\[(.*?)\]\(.*\)', r'\1', line)
        
        cleaned_lines.append(line)
            
    # Join lines and remove excessive blank lines
    cleaned_text = '\n'.join(cleaned_lines)
    cleaned_text = re.sub(r'\n\n+', '\n\n', cleaned_text).strip()
    return cleaned_text

def ingest_book_content():
    base_path = 'false/my-website/docs'
    all_mdx_files = [
        os.path.join(dp, f)
        for dp, dn, filenames in os.walk(base_path)
        for f in filenames
        if f.endswith('.mdx')
    ]

    combined_text = ""
    for mdx_file in all_mdx_files:
        with open(mdx_file, 'r', encoding='utf-8') as f:
            content = f.read()
            cleaned_content = clean_mdx_content(content)
            combined_text += f"\n\n--- Document: {mdx_file} ---\\n\n"
            combined_text += cleaned_content

    if not combined_text:
        print("No MDX content found to ingest.")
        return

    # Save the combined text to a temporary file
    temp_file_path = "combined_book_content.txt"
    with open(temp_file_path, "w", encoding="utf-8") as f:
        f.write(combined_text)
    
    # Send to FastAPI endpoint
    url = "http://localhost:8000/embed-document"
    with open(temp_file_path, "rb") as f:
        files = {"file": (os.path.basename(temp_file_path), f, "text/plain")}
        try:
            response = requests.post(url, files=files)
            response.raise_for_status()  # Raise an exception for HTTP errors
            print(f"Ingestion successful: {response.json()}")
        except requests.exceptions.RequestException as e:
            print(f"Error during ingestion: {e}")
            if hasattr(e, 'response') and e.response is not None:
                print(f"Response content: {e.response.text}")

    # Clean up the temporary file
    os.remove(temp_file_path)

if __name__ == "__main__":
    ingest_book_content()
