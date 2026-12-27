import asyncio

from app.ai.rag import generate_rag_response


async def main():

    question = "What services does Fourth Wall Architect provide?"

    result = await generate_rag_response(question, "test-conversation")

    print("\n" + "=" * 70)
    print("ANSWER")
    print("=" * 70)

    print(result["answer"])

    print("\n" + "=" * 70)
    print("SOURCES")
    print("=" * 70)

    for source in result["sources"]:
        print(source)


if __name__ == "__main__":
    asyncio.run(main())