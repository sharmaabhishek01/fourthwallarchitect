from app.ai.loader import load_pdf
from app.ai.text_splitter import split_documents
from app.ai.vectorstore import get_vectorstore


def index_documents():

    print("Loading PDFs...")

    documents = load_pdf()

    print(f"Loaded {len(documents)} pages.")

    print("Splitting documents...")

    chunks = split_documents(documents)

    # Some PDFs are copies of each other; keep each chunk of text only once
    chunks = list({chunk.page_content: chunk for chunk in chunks}.values())

    print(f"{len(chunks)} unique chunks.")

    print("Creating/loading ChromaDB...")

    vectorstore = get_vectorstore()

    # Rebuild from scratch so running this again does not duplicate data
    vectorstore.reset_collection()

    print("Adding documents to ChromaDB...")

    vectorstore.add_documents(chunks)

    print("Documents successfully indexed.")


if __name__ == "__main__":
    index_documents()