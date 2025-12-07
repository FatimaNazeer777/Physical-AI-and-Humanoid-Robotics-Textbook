# Data Model for RAG Chatbot

This document defines the key data entities for the RAG Chatbot feature, focusing on their logical structure and attributes rather than a specific database schema.

## Core Entities

### DocumentChunk

Represents a piece of text extracted from the source textbook, ready to be vectorized and stored.

-   **Type**: `Object`
-   **Attributes**:
    -   `chunk_id` (string, UUID): A unique identifier for the chunk.
    -   `text` (string): The actual text content of the chunk.
    -   `metadata` (object): Associated metadata for filtering and context.
        -   `source_document_name` (string): The filename of the original textbook.
        -   `chunk_index` (integer): The sequential index of the chunk within the document.

### API Request/Response Schemas

These are not database models but are the primary data structures for the API. They are implemented using Pydantic.

#### AskRequest

Represents a question submitted to the `/ask` or `/ask-selected` endpoints.

-   **Type**: `Object`
-   **Attributes**:
    -   `question` (string, mandatory): The user's question.
    -   `selected_text` (string, optional): A block of text to search within (for the `/ask-selected` endpoint).

#### Source

Represents a single source chunk returned with an answer.

-   **Type**: `Object`
-   **Attributes**:
    -   `text` (string): The text of the source chunk.
    -   `location` (string): Information about where the chunk came from (e.g., "From document: `textbook.txt`, chunk #5").

#### AnswerResponse

Represents the final answer returned by the API.

-   **Type**: `Object`
-   **Attributes**:
    -   `answer` (string): The generated answer to the user's question.
    -   `sources` (Array[Source]): A list of source chunks that were used to generate the answer.
