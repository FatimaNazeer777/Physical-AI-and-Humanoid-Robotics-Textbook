# Implementation Plan: RAG Chatbot

**Branch**: `003-rag-chatbot` | **Date**: 2025-12-04 | **Spec**: [specs/003-rag-chatbot/spec.md](specs/003-rag-chatbot/spec.md)
**Input**: Feature specification from `specs/003-rag-chatbot/spec.md`

## Summary

This plan outlines the architecture for an integrated RAG (Retrieval Augmented Generation) chatbot. The system will use FastAPI for the backend API, Qdrant Cloud for vector storage, and an OpenAI Agent for the chat logic. The primary function is to answer user questions based on the content of an ingested plain-text textbook, providing source-referenced answers.

## Technical Context

**Language/Version**: Python 3.11
**Primary Dependencies**: FastAPI, Uvicorn, Qdrant-client, OpenAI SDK, LangChain
**Storage**: Qdrant Cloud (Vector Store)
**Testing**: Pytest
**Target Platform**: Linux Server (via Docker container)
**Project Type**: Web Application (Backend API)
**Performance Goals**: p95 latency < 5 seconds for `/ask` endpoint.
**Constraints**: Must use user-provided credentials for OpenAI and Qdrant. Stateless API design.
**Scale/Scope**: 3 core API endpoints, designed to handle a single textbook's content.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

-   **Article 1: Educational Integrity**: **PASS**. The feature directly enhances the educational material by making it interactive and searchable.
-   **Article 2: Quality and Consistency**: **PASS**. The RAG architecture ensures answers are grounded in the provided textbook, maintaining content accuracy.
-   **Article 3: User Experience Excellence**: **PASS**. The chatbot provides a highly engaging and interactive way for users to explore the textbook content.
-   **Article 4: Technical Governance**: **PASS**. The plan uses well-supported open-source libraries (FastAPI, LangChain) and a managed cloud service, aligning with principles of scalability and avoiding deep vendor lock-in. Security for credentials will be handled via environment variables.
-   **Article 5: Collaboration and Iteration**: **PASS**. This plan is a direct result of the specified human-AI collaborative process.

**Result**: All principles are upheld. No violations detected.

## Project Structure

### Documentation (this feature)

```text
specs/003-rag-chatbot/
├── plan.md              # This file
├── research.md          # Research on chunking, file uploads, and agent creation
├── data-model.md        # Data structures for the application
├── quickstart.md        # Instructions for setup and running
├── contracts/           # OpenAPI specification
└── tasks.md             # To be created by /sp.tasks
```

### Source Code (repository root)

A single-project structure is appropriate as this is a self-contained backend service.

```text
src/
├── api/
│   ├── __init__.py
│   ├── endpoints.py     # FastAPI endpoints (/embed, /ask, etc.)
│   └── schemas.py       # Pydantic schemas for API requests/responses
├── core/
│   ├── __init__.py
│   ├── agent.py         # Logic for the OpenAI Agent
│   ├── config.py        # Configuration management (env variables)
│   └── retrieval.py     # Text chunking and Qdrant interaction logic
├── main.py              # FastAPI application entry point
└── tests/
    ├── __init__.py
    ├── integration/
    └── unit/
        ├── test_agent.py
        └── test_retrieval.py
```

**Structure Decision**: The selected structure is a single project located in `src/`. It separates concerns into `api` (the web layer), `core` (the business logic), and `tests`. This is a standard layout for a FastAPI application and provides a clean, maintainable structure.

