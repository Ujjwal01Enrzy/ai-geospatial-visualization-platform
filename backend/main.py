from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager
import logging

from api.routers import ingestion, features, tiles, analytics, models
from core.config import settings
from core.database import init_db

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Application lifespan events"""
    logger.info("Starting Geospatial AI Platform API...")
    # await init_db()  # Temporarily disabled for quick start
    yield
    logger.info("Shutting down Geospatial AI Platform API...")


app = FastAPI(
    title="Geospatial AI Platform API",
    description="REST & OGC APIs for geospatial data ingestion, AI analytics, and visualization",
    version="1.0.0",
    lifespan=lifespan,
    docs_url="/api/docs",
    redoc_url="/api/redoc",
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Health check
@app.get("/health")
async def health_check():
    """Health check endpoint"""
    return {
        "status": "healthy",
        "service": "geospatial-ai-platform",
        "version": "1.0.0"
    }


# Include routers
app.include_router(ingestion.router, prefix="/api/v1/ingestion", tags=["Data Ingestion"])
app.include_router(features.router, prefix="/api/v1/features", tags=["OGC Features"])
app.include_router(tiles.router, prefix="/api/v1/tiles", tags=["Tiles"])
app.include_router(analytics.router, prefix="/api/v1/analytics", tags=["AI Analytics"])
app.include_router(models.router, prefix="/api/v1/models", tags=["ML Models"])


@app.get("/")
async def root():
    """Root endpoint"""
    return {
        "message": "Geospatial AI Platform API",
        "version": "1.0.0",
        "docs": "/api/docs",
        "health": "/health"
    }


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(
        "main:app",
        host="0.0.0.0",
        port=8000,
        reload=True,
        log_level="info"
    )
