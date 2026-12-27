from app.ai.retriver import get_retriever


def test_retrieval():

    retriever = get_retriever()

    query = "What services does Fourth Wall Architect provide?"

    print("\nSearching company knowledge...\n")

    documents = retriever.invoke(query)

    print(f"Retrieved {len(documents)} documents.\n")

    for index, document in enumerate(documents, start=1):

        print("=" * 70)
        print(f"RESULT {index}")
        print("=" * 70)

        print("\nContent:")
        print(document.page_content)

        print("\nMetadata:")
        print(document.metadata)

        print()


if __name__ == "__main__":
    test_retrieval()