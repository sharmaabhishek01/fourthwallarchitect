from pathlib import Path

from pydantic_settings import BaseSettings, SettingsConfigDict


# backend/ folder, so paths work no matter where the server is started from
BASE_DIR = Path(__file__).resolve().parents[2]


class Settings(BaseSettings):

    GROQ_API_KEY: str
    GROQ_MODEL: str = "llama-3.3-70b-versatile"
    # Comma-separated list of frontend URLs allowed to call the API
    CORS_ORIGINS: str = "http://localhost:3000,http://localhost:5173"

    model_config = SettingsConfigDict(
        env_file=BASE_DIR / ".env",
        extra="ignore"
    )


settings = Settings()