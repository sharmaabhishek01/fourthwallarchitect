from typing import TypedDict

from langchain_core.messages import HumanMessage, SystemMessage
from langchain_groq import ChatGroq
from langgraph.graph import StateGraph, END

from app.ai.prompts import SYSTEM_PROMPT
from app.config.settings import settings


class AgentState(TypedDict):
    question: str
    answer: str


llm = ChatGroq(
    model="llama-3.3-70b-versatile",
    api_key=settings.GROQ_API_KEY,
    temperature=0.3,
)


def chatbot(state: AgentState):

    messages = [
        SystemMessage(content=SYSTEM_PROMPT),
        HumanMessage(content=state["question"]),
    ]

    response = llm.invoke(messages)

    return {
        "answer": response.content
    }


graph = StateGraph(AgentState)

graph.add_node("chatbot", chatbot)

graph.set_entry_point("chatbot")

graph.add_edge("chatbot", END)

agent = graph.compile()


async def get_ai_response(question: str):

    result = agent.invoke(
        {
            "question": question
        }
    )

    return result["answer"]




