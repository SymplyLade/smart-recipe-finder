from pathlib import Path

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(
        env_file=(
            str(Path(__file__).resolve().parents[1] / ".env"),
            str(Path(__file__).resolve().parents[1] / ".env.example"),
        ),
        extra="ignore",
    )

    # Database
    DATABASE_URL: str = "sqlite:///./recipe.db"
    DB_HOST: str = "localhost"
    DB_PORT: int = 3306
    DB_USER: str = "root"
    DB_PASSWORD: str = "password"
    DB_NAME: str = "recipe_finder"

    # JWT
    SECRET_KEY: str = "your-super-secret-key-change-this-in-production"
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60  # 1 hour

    # Email / SMTP
    SMTP_HOST: str = "smtp.gmail.com"
    SMTP_PORT: int = 587
    SMTP_USER: str = "your-email@gmail.com"
    SMTP_PASSWORD: str = "your-app-password"
    EMAIL_FROM: str = "your-email@gmail.com"
    EMAIL_FROM_NAME: str = "Smart Recipe Finder"
    SMTP_ENABLED: bool = False

    # Frontend URL (for password reset link)
    FRONTEND_URL: str = "https://smart-recipe-finder-bhsd.vercel.app"

    # Password reset token expiry (minutes)
    RESET_TOKEN_EXPIRE_MINUTES: int = 30

    # Local Ollama
    OLLAMA_BASE_URL: str = "http://127.0.0.1:11434"
    OLLAMA_MODEL: str = "llama3.2"
    OLLAMA_TIMEOUT_SECONDS: int = 120
    DATA_SOURCE_PATH: str = "../documents/smart_recipe_finder_COMPLETE.pdf"

settings = Settings()

