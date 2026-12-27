from typing import Dict, List


# Stores conversation history in memory
# Example:
# {
#     "conversation_123": [
#         {"role": "user", "content": "Hi"},
#         {"role": "assistant", "content": "Hello! How can I help you?"},
#     ]
# }
conversation_store: Dict[str, List[dict]] = {}


def get_conversation(conversation_id: str) -> List[dict]:
    """
    Get the conversation history for a conversation.
    """

    return conversation_store.get(conversation_id, [])


def add_message(
    conversation_id: str,
    role: str,
    content: str
):
    """
    Add a message to the conversation history.
    """

    if conversation_id not in conversation_store:
        conversation_store[conversation_id] = []

    conversation_store[conversation_id].append(
        {
            "role": role,
            "content": content
        }
    )

    # Keep only recent messages so prompts do not grow without limit
    del conversation_store[conversation_id][:-10]


def clear_conversation(conversation_id: str):
    """
    Clear a conversation.
    """

    conversation_store.pop(conversation_id, None)