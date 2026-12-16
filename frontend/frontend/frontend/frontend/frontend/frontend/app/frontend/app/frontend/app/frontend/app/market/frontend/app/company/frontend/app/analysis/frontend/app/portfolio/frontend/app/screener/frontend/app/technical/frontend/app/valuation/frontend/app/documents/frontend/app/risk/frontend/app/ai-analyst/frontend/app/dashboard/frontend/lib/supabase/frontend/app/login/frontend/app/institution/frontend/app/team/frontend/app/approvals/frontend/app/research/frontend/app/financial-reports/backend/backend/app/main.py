
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(
    title="EQUITRA X API",
    description="AI-powered Equity and Investment Intelligence Platform",
    version="1.0.0"
)

# Allow frontend to communicate with backend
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
            "market_intelligence": "under_development",
            "financial_analysis": "under_development",
            "portfolio_management": "under_development",
            "ai_analyst": "under_development",
            "supabase": "connection_pending"
        }
    }
