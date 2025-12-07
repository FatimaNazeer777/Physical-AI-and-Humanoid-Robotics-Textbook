from pydantic_settings import BaseSettings, SettingsConfigDict

class Settings(BaseSettings):
    # To load from a .env file, we specify the file path
    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8")

    # OpenAI API Key
    OPENAI_API_KEY: str

    # Qdrant Configuration
    QDRANT_URL: str
    QDRANT_API_KEY: str
    QDRANT_COLLECTION_NAME: str = "textbook_collection"

# Create a single instance of the settings to be used throughout the application
settings = Settings()
