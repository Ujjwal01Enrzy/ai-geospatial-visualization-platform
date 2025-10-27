from pydantic_settings import BaseSettings
from typing import List
import os


class Settings(BaseSettings):
    """Application configuration"""
    
    # Application
    APP_NAME: str = "Geospatial AI Platform"
    APP_VERSION: str = "1.0.0"
    DEBUG: bool = True
    
    # API
    API_V1_PREFIX: str = "/api/v1"
    CORS_ORIGINS: List[str] = ["http://localhost:3000", "http://localhost:3001", "http://localhost:3002", "http://localhost:8080"]
    
    # Database
    DATABASE_URL: str = "postgresql+asyncpg://geouser:geopass@localhost:5432/geospatial_db"
    POSTGIS_VERSION: str = "3.4"
    
    # Redis
    REDIS_URL: str = "redis://localhost:6379/0"
    
    # Object Storage (S3/GCS/MinIO)
    STORAGE_TYPE: str = "s3"  # s3, gcs, minio
    S3_BUCKET: str = "geospatial-data"
    S3_REGION: str = "us-east-1"
    AWS_ACCESS_KEY_ID: str = ""
    AWS_SECRET_ACCESS_KEY: str = ""
    
    # GCS
    GCS_BUCKET: str = "geospatial-data"
    GCS_PROJECT_ID: str = ""
    GOOGLE_APPLICATION_CREDENTIALS: str = ""
    
    # MinIO
    MINIO_ENDPOINT: str = "localhost:9000"
    MINIO_ACCESS_KEY: str = ""
    MINIO_SECRET_KEY: str = ""
    
    # AI/ML Model Serving
    MODEL_SERVING_URL: str = "http://localhost:8080"  # TorchServe/BentoML
    TORCHSERVE_INFERENCE_URL: str = "http://localhost:8080/predictions"
    TORCHSERVE_MANAGEMENT_URL: str = "http://localhost:8081"
    
    # Processing
    MAX_WORKERS: int = 4
    CHUNK_SIZE: int = 1024 * 1024  # 1MB
    TILE_SIZE: int = 512
    
    # Geospatial
    DEFAULT_CRS: str = "EPSG:4326"
    PROCESSING_CRS: str = "EPSG:3857"
    
    # Security
    SECRET_KEY: str = "your-secret-key-change-in-production"
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 30
    
    # Monitoring
    ENABLE_METRICS: bool = True
    ENABLE_TRACING: bool = True
    
    # Data Sources
    SENTINEL_HUB_CLIENT_ID: str = ""
    SENTINEL_HUB_CLIENT_SECRET: str = ""
    PLANET_API_KEY: str = ""
    
    class Config:
        env_file = ".env"
        case_sensitive = True


settings = Settings()
