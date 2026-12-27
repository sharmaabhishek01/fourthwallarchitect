from langchain_community.document_loaders import PyPDFLoader

from app.config.settings import BASE_DIR


PDF_DIRECTORY = BASE_DIR / "knowledge" / "pdf"


def load_pdf():
    documents = []

    pdf_files = list(PDF_DIRECTORY.glob("*.pdf"))

    if not pdf_files:
        raise FileNotFoundError(
            f"No PDF files found in {PDF_DIRECTORY}"
        )

    for pdf_file in pdf_files:
        print(f"Loading: {pdf_file.name}")

        loader = PyPDFLoader(str(pdf_file))
        pdf_documents = loader.load()

        documents.extend(pdf_documents)

    print(f"Loaded {len(documents)} pages from {len(pdf_files)} PDF(s)")

    return documents