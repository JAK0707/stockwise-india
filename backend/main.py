# StockAI India - Backend
# FastAPI backend for Indian stock market analysis platform

"""
Main FastAPI Application Entry Point

This is the main entry point for the StockAI India backend API.
It will handle:
- Stock price data endpoints
- News fetching and aggregation
- AI-powered insights using RAG (Retrieval Augmented Generation)
- User authentication (future)

To run locally:
    uvicorn main:app --reload

Environment variables required:
    - DATABASE_URL: PostgreSQL connection string
    - OPENAI_API_KEY: For AI insights (optional)
    - NEWS_API_KEY: For news aggregation
"""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

# TODO: Import routers when implemented
# from api import stocks, news, insights

app = FastAPI(
    title="StockAI India API",
    description="AI-powered Indian stock market analysis platform",
    version="1.0.0",
)

# CORS middleware configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # TODO: Configure for production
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
            "database": "not_connected",  # TODO: Implement database check
            "news_api": "not_connected",  # TODO: Implement news API check
            "ai_service": "not_connected",  # TODO: Implement AI service check
        }
    }


# TODO: Include routers when implemented
# app.include_router(stocks.router, prefix="/api/stocks", tags=["Stocks"])
# app.include_router(news.router, prefix="/api/news", tags=["News"])
# app.include_router(insights.router, prefix="/api/insights", tags=["AI Insights"])


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
