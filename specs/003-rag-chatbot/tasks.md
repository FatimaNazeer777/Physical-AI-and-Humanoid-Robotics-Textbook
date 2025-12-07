# Task List: RAG Chatbot

**Feature**: `003-rag-chatbot`
**Plan**: [specs/003-rag-chatbot/plan.md](specs/003-rag-chatbot/plan.md)

This document breaks down the implementation of the RAG Chatbot feature into actionable, dependency-ordered tasks.

---

## Phase 1: Project Setup

**Goal**: Initialize the project structure and basic file layout.

- [x] T001 Create the source directory structure: `src/api`, `src/core`, `src/tests/unit`, `src/tests/integration`.
- [x] T002 [P] Create empty `__init__.py` files in `src/`, `src/api/`, `src/core/`, `src/tests/`, `src/tests/unit/`, and `src/tests/integration/`.
- [x] T003 Create a `requirements.txt` file with initial dependencies: `fastapi`, `uvicorn`, `python-dotenv`, `qdrant-client`, `openai`, `langchain`.
- [x] T004 Create the main application file `src/main.py` with a basic FastAPI app instance.

---

## Phase 2: Foundational Components

**Goal**: Implement core services and configuration that all other parts of the app will depend on.

- [x] T005 Implement configuration management in `src/core/config.py` to load `OPENAI_API_KEY`, `QDRANT_URL`, `QDRANT_API_KEY`, and `QDRANT_COLLECTION_NAME` from a `.env` file.
- [x] T006 [P] Define all Pydantic schemas from `data-model.md` (`AskRequest`, `AskSelectedRequest`, `AnswerResponse`, `Source`) in `src/api/schemas.py`.
- [x] T007 Implement the Qdrant client initialization in `src/core/retrieval.py`. It should connect to Qdrant on startup and ensure the collection specified in the config exists, using the vector size for OpenAI embeddings (e.g., 1536).

---

## Phase 3: User Story 1 - Document Ingestion

**Goal**: Implement the `/embed-document` endpoint to process and store the textbook.
**Independent Test**: An API call to `/embed-document` with a `.txt` file successfully stores the content in Qdrant, and a failure call returns a clear error.

- [x] T008 [US1] Implement text chunking logic in `src/core/retrieval.py` using `RecursiveCharacterTextSplitter` as decided in `research.md`.
- [x] T009 [US1] Implement the vectorization and storage logic in `src/core/retrieval.py`. This function will take text chunks, generate embeddings using OpenAI, and `upsert` them into Qdrant.
- [x] T010 [US1] Implement the `/embed-document` endpoint in `src/api/endpoints.py`. This endpoint will handle the file upload, sanitize the filename, call the chunking and storage functions, and return a success message.
- [x] T011 [US1] Create an API router in `src/api/endpoints.py` and include it in the main app in `src/main.py`.

---

## Phase 4: User Story 2 - Ask Question (Full Book)

**Goal**: Implement the `/ask` endpoint to answer questions based on the entire textbook.
**Independent Test**: An API call to `/ask` with a question returns a source-referenced answer based on the previously ingested document.

- [x] T012 [P] [US2] Implement the retrieval function in `src/core/retrieval.py` that takes a question string, generates an embedding, and performs a search against the Qdrant collection.
- [x] T013 [US2] Implement the core agent and tool logic in `src/core/agent.py`. This will create the LangChain agent and the retrieval `Tool` that uses the function from the previous task.
- [x] T014 [US2] Implement the `/ask` endpoint in `src/api/endpoints.py`. This endpoint will receive a question, pass it to the agent, and return the agent's response in the format defined in `schemas.py`.

---

## Phase 5: User Story 3 - Ask Question (Selected Text)

**Goal**: Implement the `/ask-selected` endpoint to answer questions based on a small, user-provided text block.
**Independent Test**: An API call to `/ask-selected` with a question and a block of text returns a source-referenced answer based *only* on that block of text.

- [x] T015 [P] [US3] Implement a new function in `src/core/retrieval.py` that creates a temporary, in-memory vector store for a given block of text.
- [x] T016 [US3] Implement a new function in `src/core/agent.py` that uses the temporary vector store from the previous task to answer a question. This allows for focused Q&A without querying the main database.
- [x] T017 [US3] Implement the `/ask-selected` endpoint in `src/api/endpoints.py`. It will receive a question and `selected_text`, call the appropriate agent function, and return the response.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Goal**: Add production-readiness features like logging and error handling.

- [x] T018 [P] Implement structured logging (e.g., using Python's `logging` module) in `src/main.py` and other core modules.
- [x] T019 Implement global exception handling in `src/main.py` to catch unhandled errors and return a standardized JSON error response.
- [x] T020 Review and update the `README.md` file with final instructions based on the completed `quickstart.md`.

---

## Implementation Strategy & Dependencies

The implementation is phased by user story to allow for incremental, testable delivery.

-   **MVP Scope**: The MVP consists of completing **Phase 1, 2, 3, and 4**. This will deliver the core functionality of ingesting a document and asking questions against it.
-   **User Story Dependencies**:
    -   `US1 (Ingest)` is a prerequisite for `US2 (Ask Full Book)`.
    -   `US3 (Ask Selected)` is independent of US1 and US2 and can be worked on in parallel after Phase 2 is complete.

## Parallel Execution Opportunities

-   **Phase 2**: Task T006 (Schema Definition) can be done in parallel with T005 and T007.
-   **User Stories**: After Phase 2 is complete, work on **User Story 1** and **User Story 3** can happen in parallel, as they operate on different logic paths and endpoints.
-   **Within Stories**: Tasks marked with `[P]` can often be parallelized. For example, in US2, the retrieval function (T012) can be developed in parallel with the agent setup (T013) by using a mock retrieval function initially.
