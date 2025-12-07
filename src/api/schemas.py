from pydantic import BaseModel
from typing import List

# ===============================================================================
# API Request Schemas
# ===============================================================================

class AskRequest(BaseModel):
    """Schema for the /ask endpoint."""
    question: str

class AskSelectedRequest(BaseModel):
    """Schema for the /ask-selected endpoint."""
    question: str
    selected_text: str

# ===============================================================================
# API Response Schemas
# ===============================================================================

class Source(BaseModel):
    """Schema for a single source chunk returned with an answer."""
    text: str
    location: str

class AnswerResponse(BaseModel):
    """Schema for the final answer returned by the API."""
    answer: str
    sources: List[Source]
