import os
import re
from pathlib import Path

def clean_mdx_content(content: str) -> str:
    """
    Cleans MDX/Markdown content by removing front matter, JSX components,
    Docusaurus directives, and converting basic Markdown to plain text.
    """
    lines = content.split('\n')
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

        # Convert Markdown headings to plain text with proper formatting
        line = re.sub(r'^\s*#{6}\s*(.*)', r'###### \1', line)  # H6
        line = re.sub(r'^\s*#{5}\s*(.*)', r'##### \1', line)  # H5
        line = re.sub(r'^\s*#{4}\s*(.*)', r'#### \1', line)  # H4
        line = re.sub(r'^\s*#{3}\s*(.*)', r'### \1', line)  # H3
        line = re.sub(r'^\s*#{2}\s*(.*)', r'## \1', line)   # H2
        line = re.sub(r'^\s*#{1}\s*(.*)', r'# \1', line)    # H1

        # Remove bold/italic markdown
        line = re.sub(r'(\*\*|__)(.*?)\1', r'\2', line)
        line = re.sub(r'(\*|_)(.*?)\1', r'\2', line)
        # Remove links: [text](url)
        line = re.sub(r'\[(.*?)\]\(.*\)', r'\1', line)
        # Remove images: ![alt text](url)
        line = re.sub(r'!\[([^\]]*)\]\(.*\)', r'\1', line)

        cleaned_lines.append(line)

    # Join lines and remove excessive blank lines
    cleaned_text = '\n'.join(cleaned_lines)
    cleaned_text = re.sub(r'\n\n+', '\n\n', cleaned_text).strip()
    return cleaned_text

def extract_all_content(base_path: str) -> str:
    """
    Scans the Docusaurus project and extracts content from all MD/MDX files.
    """
    print(f"Scanning Docusaurus project at: {base_path}")
    
    # Find all .md and .mdx files in the docs directory and subdirectories
    md_files = []
    for root, dirs, files in os.walk(base_path):
        for file in files:
            if file.endswith(('.md', '.mdx')):
                md_files.append(os.path.join(root, file))
    
    print(f"Found {len(md_files)} Markdown/MDX files:")
    for file in md_files:
        print(f"  - {file}")
    
    # Extract content from each file
    combined_content = []
    for md_file in md_files:
        try:
            with open(md_file, 'r', encoding='utf-8') as f:
                content = f.read()
                # Add file header to identify the source
                rel_path = os.path.relpath(md_file, base_path)
                header = f"\n\n--- START OF {rel_path} ---\n"
                footer = f"\n--- END OF {rel_path} ---\n"
                
                cleaned_content = clean_mdx_content(content)
                combined_content.append(header + cleaned_content + footer)
                
                print(f"Processed: {rel_path}")
        except Exception as e:
            print(f"Error processing {md_file}: {e}")
    
    return "".join(combined_content)

if __name__ == "__main__":
    docusaurus_path = "false/my-website/docs"
    
    if os.path.exists(docusaurus_path):
        all_content = extract_all_content(docusaurus_path)
        
        # Write the combined content to a file
        output_file = "extracted_textbook_content.txt"
        with open(output_file, "w", encoding="utf-8") as f:
            f.write(all_content)
        
        print(f"\nExtraction complete! Combined content written to: {output_file}")
        print(f"Total content length: {len(all_content)} characters")
    else:
        print(f"Error: Directory {docusaurus_path} does not exist")