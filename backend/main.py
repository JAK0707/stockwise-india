# StockAI India - Backend
# FastAPI backend for Indian stock market analysis platform using Reinforcement Learning

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from api import predict

app = FastAPI(
    title="StockAI India API",
    description="RL-powered Indian stock market analysis platform",
    version="1.0.0",
)

# CORS middleware configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allows all origins, including localhost:8080
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
async def root():
    """Health check endpoint"""
    return {"status": "healthy", "message": "StockAI India API is running"}

@app.get("/api/health")
async def health_check():
    """Detailed health check"""
    return {
        "status": "healthy",
        "services": {
            "rl_engine": "connected",
        }
    }

# Include routers
app.include_router(predict.router, prefix="/api/predict", tags=["Predictions"])

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
