from pydantic import BaseModel, Field


class ChatRequest(BaseModel):
    conversation_id: str = Field(min_length=1, max_length=100)
    # Guardrails reply politely above 2000; this only rejects huge payloads
    message: str = Field(max_length=10000)


class ChatResponse(BaseModel):
    conversation_id: str
    message: str