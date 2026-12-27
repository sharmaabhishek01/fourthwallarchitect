from app.ai.loader import load_pdf
from app.ai.text_splitter import split_documents


documents = load_pdf()

chunks = split_documents(documents)

print("\n========== CHUNK INFORMATION ==========\n")

for i, chunk in enumerate(chunks[:5]):

    print(f"CHUNK {i + 1}")
    print("-" * 50)

    print(chunk.page_content[:500])

    print("\nMetadata:")
    print(chunk.metadata)

    print("\n")

    