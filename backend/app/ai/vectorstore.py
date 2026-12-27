from functools import lru_cache

from langchain_chroma import Chroma

from app.ai.embeddings import get_embedding_model
from app.config.settings import BASE_DIR


CHROMA_DIR = BASE_DIR / "chroma_db"

COLLECTION_NAME = "company_knowledge"


@lru_cache(maxsize=1)
def get_vectorstore():
    embedding_model = get_embedding_model()

    vectorstore = Chroma(
        collection_name=COLLECTION_NAME,
        embedding_function=embedding_model,
        persist_directory=str(CHROMA_DIR),
    )

    return vectorstore