# from fastapi import FastAPI

# from app.api.router import api_router

# app = FastAPI(
#     title="Fourthwallarchitect support",
#     version="1.0.0"
# )

# app.include_router(api_router)


# @app.get("/")
# async def home():
#     return {
#         "message": "Welcome to FourthwAllArchitect "
#     }


# @app.get("/health")
# async def health():
#     return {
#         "status": "healthy"
#     }


from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from contextlib import asynccontextmanager

from app.api.router import api_router
from app.config.settings import settings
from app.ai.vectorstore import get_vectorstore


@asynccontextmanager
async def lifespan(app: FastAPI):
    # Load the embedding model and ChromaDB at startup, not on the first question
    get_vectorstore().similarity_search("warmup", k=1)
    yield


app = FastAPI(
    title="Fourthwallarchitect support",
    version="1.0.0",
    lifespan=lifespan
)


# -------------------------
# CORS
# -------------------------

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        origin.strip().rstrip("/")
        for origin in settings.CORS_ORIGINS.split(",")
        if origin.strip()
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


app.include_router(api_router)


@app.get("/")
async def home():

    return {
        "message": "Welcome to FourthwAllArchitect"
    }


@app.get("/health")
async def health():

    return {
        "status": "healthy"
    }