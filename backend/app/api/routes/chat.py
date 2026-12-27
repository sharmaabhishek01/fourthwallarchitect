# from fastapi import APIRouter

# from app.ai.rag import generate_rag_response
# from app.ai.guardrails import validate_input, validate_output
# from app.schemas.chat import ChatRequest, ChatResponse

# router = APIRouter()


# @router.post("/chat", response_model=ChatResponse)
# async def chat(request: ChatRequest):

#     # -------------------------
#     # INPUT GUARDRAIL
#     # -------------------------

#     is_valid, error_message = validate_input(request.message)

#     if not is_valid:
#         return ChatResponse(
#             message=error_message
#         )

#     # -------------------------
#     # RAG + LLM
#     # -------------------------

#     result = await generate_rag_response(request.message)

#     answer = result["answer"]

#     # -------------------------
#     # OUTPUT GUARDRAIL
#     # -------------------------

#     is_valid, error_message = validate_output(answer)

#     if not is_valid:
#         return ChatResponse(
#             message=error_message
#         )

#     # -------------------------
#     # FINAL RESPONSE
#     # -------------------------

#     return ChatResponse(
#         message=answer
#     )



import logging

from fastapi import APIRouter, HTTPException

from app.ai.rag import generate_rag_response
from app.ai.guardrails import validate_input, validate_output
from app.schemas.chat import ChatRequest, ChatResponse

logger = logging.getLogger(__name__)
router = APIRouter()


@router.post("/chat", response_model=ChatResponse)
async def chat(request: ChatRequest):

    # -------------------------
    # INPUT GUARDRAIL
    # -------------------------

    is_valid, error_message = validate_input(request.message)

    if not is_valid:
        return ChatResponse(
            conversation_id=request.conversation_id,
            message=error_message
        )

    # -------------------------
    # RAG + LLM + MEMORY
    # -------------------------

    try:
        result = await generate_rag_response(
            request.message,
            request.conversation_id
        )
    except Exception:
        logger.exception("Chat request failed")
        raise HTTPException(
            status_code=503,
            detail="The assistant is temporarily unavailable."
        )

    answer = result["answer"]

    # -------------------------
    # OUTPUT GUARDRAIL
    # -------------------------

    is_valid, error_message = validate_output(answer)

    if not is_valid:
        return ChatResponse(
            conversation_id=request.conversation_id,
            message=error_message
        )

    # -------------------------
    # FINAL RESPONSE
    # -------------------------

    return ChatResponse(
        conversation_id=request.conversation_id,
        message=answer
    )
