# from app.ai.retriver import get_retriever
# from app.ai.prompts import RAG_PROMPT
# from app.config.settings import settings

# from langchain_groq import ChatGroq
# from app.ai.intent import is_greeting

# FALLBACK_MESSAGE = (
#     "I’d be happy to help, but I don’t have enough information "
#     "to provide an accurate answer to that at the moment. "
#     "Please feel free to ask about our services, projects, "
#     "pricing, or other aspects of Fourth Wall Architect."
# )


# # Lower ChromaDB distance = better match
# RELEVANCE_THRESHOLD = 0.8


# def get_llm():

#     return ChatGroq(
#         model=settings.GROQ_MODEL,
#         temperature=0,
#         api_key=settings.GROQ_API_KEY,
#     )


# async def generate_rag_response(question: str):

#     # --------------------------------
#     # 1. Handle greetings
#     # --------------------------------

#     if is_greeting(question):

#         return {
#             "answer": (
#                 "Hello! Welcome to Fourth Wall Architect. "
#                 "How can I assist you today? You can ask me about "
#                 "our services, projects, pricing, or other company-related information."
#             ),
#             "sources": []
#         }

#     # --------------------------------
#     # 2. Retrieve relevant documents
#     # --------------------------------

#     retriever = get_retriever()

#     documents = await retriever.ainvoke(question)

#     if not documents:

#         return {
#             "answer": (
#                 "I’m sorry, but I couldn’t find relevant information "
#                 "in the Fourth Wall Architect knowledge base to answer "
#                 "your question accurately."
#             ),
#             "sources": []
#         }

#     # --------------------------------
#     # 3. Build context
#     # --------------------------------

#     context_parts = []
#     sources = []

#     for document in documents:

#         context_parts.append(
#             document.page_content
#         )

#         sources.append({
#             "source": document.metadata.get("source"),
#             "page": document.metadata.get("page")
#         })

#     context = "\n\n---\n\n".join(context_parts)

#     # --------------------------------
#     # 4. Create prompt
#     # --------------------------------

#     prompt = RAG_PROMPT.format(
#         context=context,
#         question=question
#     )

#     # --------------------------------
#     # 5. Call LLM
#     # --------------------------------

#     llm = get_llm()

#     response = await llm.ainvoke(prompt)

#     # --------------------------------
#     # 6. Return response
#     # --------------------------------

#     return {
#         "answer": response.content,
#         "sources": sources
#     }


from app.ai.retriver import get_retriever
from app.ai.prompts import RAG_PROMPT
from app.config.settings import settings

import logging
import time
from functools import lru_cache

from langchain_groq import ChatGroq
from app.ai.intent import is_greeting
from app.ai.memory import get_conversation, add_message


FALLBACK_MESSAGE = (
    "I’d be happy to help, but I don’t have enough information "
    "to provide an accurate answer to that at the moment. "
    "Please feel free to ask about our services, projects, "
    "pricing, or other aspects of Fourth Wall Architect."
)


# Lower ChromaDB distance = better match
RELEVANCE_THRESHOLD = 0.8


logger = logging.getLogger("uvicorn.error")


# Created once and reused, so each request does not open a new connection
@lru_cache(maxsize=1)
def get_llm():

    return ChatGroq(
        model=settings.GROQ_MODEL,
        temperature=0,
        api_key=settings.GROQ_API_KEY,
    )


async def generate_rag_response(
    question: str,
    conversation_id: str
):

    # --------------------------------
    # 1. Get conversation history
    # --------------------------------

    history = get_conversation(conversation_id)

    # --------------------------------
    # 2. Handle greetings
    # --------------------------------

    if is_greeting(question):

        answer = (
            "Hello! Welcome to Fourth Wall Architect. "
            "How can I assist you today? You can ask me about "
            "our services, projects, pricing, or other company-related information."
        )

        # Save conversation
        add_message(
            conversation_id,
            "user",
            question
        )

        add_message(
            conversation_id,
            "assistant",
            answer
        )

        return {
            "answer": answer,
            "sources": []
        }

    # --------------------------------
    # 3. Retrieve relevant documents
    # --------------------------------

    retriever = get_retriever()

    start = time.perf_counter()

    documents = await retriever.ainvoke(question)

    logger.info("Retrieval took %.2fs", time.perf_counter() - start)

    if not documents:

        answer = FALLBACK_MESSAGE

        # Save conversation
        add_message(
            conversation_id,
            "user",
            question
        )

        add_message(
            conversation_id,
            "assistant",
            answer
        )

        return {
            "answer": answer,
            "sources": []
        }

    # --------------------------------
    # 4. Build context
    # --------------------------------

    context_parts = []
    sources = []

    for document in documents:

        context_parts.append(
            document.page_content
        )

        sources.append({
            "source": document.metadata.get("source"),
            "page": document.metadata.get("page")
        })

    context = "\n\n---\n\n".join(context_parts)

    # --------------------------------
    # 5. Build conversation history
    # --------------------------------

    history_text = ""

    for message in history:

        history_text += (
            f"{message['role'].capitalize()}: "
            f"{message['content']}\n"
        )

    # --------------------------------
    # 6. Create prompt
    # --------------------------------

    prompt = RAG_PROMPT.format(
        context=context,
        question=question,
        history=history_text
    )

    # --------------------------------
    # 7. Call LLM
    # --------------------------------

    llm = get_llm()

    start = time.perf_counter()

    response = await llm.ainvoke(prompt)

    logger.info("Groq took %.2fs", time.perf_counter() - start)

    answer = response.content

    # --------------------------------
    # 8. Save conversation
    # --------------------------------

    add_message(
        conversation_id,
        "user",
        question
    )

    add_message(
        conversation_id,
        "assistant",
        answer
    )

    # --------------------------------
    # 9. Return response
    # --------------------------------

    return {
        "answer": answer,
        "sources": sources
    }