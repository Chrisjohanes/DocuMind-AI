from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import text
from app.database.connection import engine
from app.api.routes.documents import router as documents_router
from app.api.routes.ai import router as ai_router

# Initialize FastAPI application
app = FastAPI(
    title="DocuMind AI API",
    description="AI-Powered Document Assistant REST API",
    version="1.0.0"
)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(documents_router)

app.include_router(ai_router)

# Root endpoint
@app.get("/")
def root():
    return {
        "message": "Welcome to DocuMind AI API"
    }


# Health check endpoint
@app.get("/api/health")
def health_check():
    return {
        "status": "healthy",
        "application": "DocuMind AI",
        "message": "Backend is running successfully"
    }

    # Database health check
@app.get("/api/database/health")
def database_health_check():
    try:
        with engine.connect() as connection:
            connection.execute(text("SELECT 1"))

        return {
            "status": "connected",
            "database": "SQLite",
            "message": "Database connection successful"
        }

    except Exception as error:
        return {
            "status": "error",
            "message": str(error)
        }
