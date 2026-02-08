from pydantic import BaseSettings


class Settings(BaseSettings):
    app_name: str = "ERP Freelancer"
    api_v1_prefix: str = "/api/v1"
    secret_key: str = "change-me"
    access_token_expire_minutes: int = 60 * 24
    database_url: str = "postgresql+psycopg2://erp_user:erp_password@localhost:5432/erp_db"

    class Config:
        env_file = ".env"


settings = Settings()
