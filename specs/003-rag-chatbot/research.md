# Research & Decisions for RAG Chatbot

This document consolidates research findings and key technical decisions for the RAG Chatbot feature.

## 1. Text Chunking Strategy

**Decision**: We will use a `RecursiveCharacterTextSplitter` strategy, prioritizing paragraph breaks to maintain semantic context.

**Rationale**:
- The source material is plain text, which lacks explicit structural elements like headers. Recursive splitting provides a robust way to create semantically coherent chunks.
- It will first attempt to split the text by double newlines (`\n\n`), then single newlines (`\n`), and finally by sentences. This hierarchy respects the logical structure of prose.
- An overlap between chunks (e.g., 100 tokens) will be used to ensure context is not lost at chunk boundaries.

**Alternatives Considered**:
- **Fixed-size chunking**: Rejected because it can arbitrarily split sentences and break semantic meaning, which is critical for accurate retrieval.
- **Semantic chunking**: Rejected for this initial implementation due to higher computational complexity and cost (requires embedding generation during the chunking process itself). Recursive splitting offers a good balance of performance and quality.

## 2. File Ingestion API

**Decision**: The `/embed-document` endpoint will be an `async` FastAPI route that accepts a file upload using `UploadFile`.

**Rationale**:
- `UploadFile` is the standard and most efficient way to handle file uploads in FastAPI. It streams large files to disk instead of loading them entirely into memory, preventing potential memory exhaustion.
- The user chose this method during the clarification phase.
- The implementation will include sanitizing the filename to prevent path traversal attacks.

**Alternatives Considered**:
- **Raw text in body**: Rejected as it's not suitable for large textbook files due to request size limits.
- **File path on server**: Rejected as it adds the complexity of requiring a separate file upload mechanism outside the application's API.

## 3. OpenAI Agent and Retrieval Tool

**Decision**: We will use the LangChain library to create a ReAct (Reasoning and Acting) agent. A single retrieval `Tool` will be provided to the agent.

**Rationale**:
- LangChain's `create_react_agent` provides a standardized and powerful way to build agents that can reason about which tool to use.
- The retrieval tool will be connected to a Qdrant retriever. The tool's description will explicitly state that it should be used to "answer questions about the textbook content."
- This approach clearly separates the agent's reasoning logic from the retrieval mechanism.

**Alternatives Considered**:
- **Custom agent loop**: Rejected as it would require re-implementing complex logic for reasoning, tool selection, and parsing that LangChain already provides and has battle-tested.

## 4. Qdrant Vector Store Integration

**Decision**: We will use the `qdrant-client` Python library to connect to the user-provided Qdrant Cloud URL and API key.

**Rationale**:
- The official client is the most reliable and feature-complete way to interact with Qdrant.
- On application startup, the system will ensure the collection exists using `recreate_collection` (which is idempotent), specifying the vector size (e.g., 1536 for OpenAI's `text-embedding-ada-002`) and `Cosine` distance metric.
- Document chunks will be vectorized and stored using the `client.upsert()` method.
- The retrieval function for the agent tool will use `client.search()` to find the most relevant document chunks for a given query.

**Alternatives Considered**:
- **Direct HTTP requests**: Rejected as this would be more complex and error-prone than using the official, well-maintained Python client.
