# Quickstart for RAG Chatbot Backend

This guide provides the essential steps to set up and run the RAG Chatbot backend service locally.

## Prerequisites

-   Python 3.11 or later
-   Poetry for dependency management (or `pip`)
-   Access to Qdrant Cloud and an OpenAI API key

## 1. Setup Environment

First, clone the repository and navigate into the project directory.

Create a `.env` file in the root of the project directory. This file will hold your secret credentials. **Do not commit this file to version control.**

```bash
# .env

# Your OpenAI API Key
OPENAI_API_KEY="sk-..."

# Your Qdrant Cloud URL
QDRANT_URL="https://..."

# Your Qdrant Cloud API Key
QDRANT_API_KEY="..."

# The name for the Qdrant collection
QDRANT_COLLECTION_NAME="textbook_collection"
```

## 2. Install Dependencies

Install the required Python packages. If using Poetry:

```bash
poetry install
```

Alternatively, if a `requirements.txt` file is generated, you can use pip:

```bash
pip install -r requirements.txt
```

## 3. Run the Application

Once the dependencies are installed and the `.env` file is configured, you can start the FastAPI server using Uvicorn.

```bash
uvicorn src.main:app --reload
```

The application will be available at `http://127.0.0.1:8000`.

## 4. Using the API

You can interact with the API via the automatically generated documentation at `http://127.0.0.1:8000/docs`.

### Step 1: Embed the Textbook

-   Go to the `/embed-document` endpoint in the docs.
-   Click "Try it out".
-   Select a `.txt` file for upload and click "Execute".

### Step 2: Ask Questions

-   Go to the `/ask` or `/ask-selected` endpoint.
-   Provide a JSON body with your question (and `selected_text` if applicable).
-   Click "Execute" to get a source-referenced answer.
