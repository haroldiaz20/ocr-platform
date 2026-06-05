from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    database_url: str = "postgresql+asyncpg://ocr:ocr_secret@localhost:5432/ocr_platform"
    jwt_secret: str = "dev-secret-change-in-production"
    jwt_expire_minutes: int = 1440
    cors_origins: str = "http://localhost:5173"
    upload_dir: str = "uploads"
    max_upload_size_mb: int = 10
    api_public_url: str = "http://localhost:8000"

    @property
    def cors_origin_list(self) -> list[str]:
        return [origin.strip() for origin in self.cors_origins.split(",") if origin.strip()]


settings = Settings()
