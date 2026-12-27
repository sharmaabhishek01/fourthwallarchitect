GREETING_MESSAGES = {
    "hi",
    "hello",
    "hey",
    "hii",
    "hiii",
    "good morning",
    "good afternoon",
    "good evening",
}


def is_greeting(message: str) -> bool:
    normalized_message = message.strip().lower()

    return normalized_message in GREETING_MESSAGES