# Humanoid Robotics Textbook - RAG Chatbot API

This project is a backend service that provides a RESTful API for a Retrieval Augmented Generation (RAG) chatbot. The chatbot is designed to answer questions about the content of the "Humanoid Robotics Textbook".

The API allows for ingesting the textbook content and then asking questions against either the full text or a selected portion of it.

## Features

-   **Document Ingestion**: Upload a plain text version of the textbook to be processed and stored in a vector database.
-   **Full-Text Q&A**: Ask questions and receive source-referenced answers based on the entire textbook.
-   **Selected-Text Q&A**: Ask questions about a specific block of text for more focused answers.

## Tech Stack

-   **Backend Framework**: FastAPI
-   **Vector Database**: Qdrant
-   **LLM and Embeddings**: OpenAI
-   **Orchestration**: LangChain

## Getting Started

### Prerequisites

-   Python 3.11 or later
-   Access to Qdrant Cloud and an OpenAI API key

### Installation

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd <repository-directory>
    ```

2.  **Create Environment File:**

    Create a `.env` file in the root of the project directory. This file will hold your secret credentials.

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

3.  **Install Dependencies:**
    ```bash
    pip install -r requirements.txt
    ```

### Running the Application

Once the dependencies are installed and the `.env` file is configured, you can start the FastAPI server using Uvicorn.

```bash
uvicorn src.main:app --reload
```

The API will be available at `http://127.0.0.1:8000`, with interactive documentation at `http://127.0.0.1:8000/docs`.

### API Usage

1.  **Embed the Textbook**: Use the `/api/embed-document` endpoint to upload the `.txt` textbook file.
2.  **Ask Questions**: Use the `/api/ask` or `/api/ask-selected` endpoints to ask questions.
"# AI-HumanRobotics-Book-Hackhaton" 
