
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.auth import router as auth_router

app = FastAPI(
    title="EQUITRA X API",
    description="AI-powered Equity and Investment Intelligence Platform",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://localhost:3001",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Authentication API
app.include_router(auth_router)


@app.get("/")
def root():
    return {
        "message": "Welcome to EQUITRA X API",
        "status": "running",
        "version": "1.0.0"
    }


@app.get("/api/health")
def health_check():
    return {
        "status": "healthy",
        "service": "EQUITRA X Backend",
        "backend": "Python FastAPI"
    }


@app.get("/api/v1/status")
def system_status():
    return {
        "platform": "EQUITRA X",
        "api_status": "operational",
        "modules": {
            "authentication": "configured",
            "market_intelligence": "under_development",
            "financial_analysis": "under_development",
            "portfolio_management": "under_development",
            "ai_analyst": "under_development",
            "supabase": "credentials_pending"
        }
    }

