import os
from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    PROJECT_NAME: str = "TalentFlow-AI"
    API_V1_STR: str = "/api/v1"
    SECRET_KEY: str = "talentflow_secret_key_super_secure_2026_production"
    GROQ_API_KEY: str = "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"
    DATABASE_URL: str = "sqlite:///./talentflow.db"

    class Config:
        env_file = ".env"
        extra = "ignore"

settings = Settings()
