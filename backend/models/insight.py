"""
Insight Model

SQLAlchemy ORM model for AI-generated insights.
Represents:
- Stock analysis insights
- Sentiment and confidence scores
- Technical analysis results
- Price targets
"""

from datetime import datetime
from typing import List, Optional, Dict, Any

# TODO: Uncomment when database is configured
# from sqlalchemy import Column, Integer, String, Float, DateTime, Text, JSON, ForeignKey
# from sqlalchemy.orm import relationship
# from database import Base


class Insight:
    """
    AI Insight ORM Model
    
    Stores AI-generated stock insights.
    
    Attributes:
        id: Primary key
        stock_id: Foreign key to Stock
        symbol: Stock symbol (denormalized for quick access)
        sentiment: Overall sentiment (Bullish/Neutral/Bearish)
        confidence_score: AI confidence (0-100)
        summary: AI-generated summary
        news_drivers: Key news factors
        technical_indicators: Technical analysis data
        price_targets: Low/mid/high price targets
        generated_at: When insight was generated
        expires_at: When insight becomes stale
        model_version: AI model version used
        metadata: Additional data
    
    Example:
        insight = Insight(
            symbol="RELIANCE",
            sentiment="Bullish",
            confidence_score=78,
            summary="Strong momentum driven by Jio and retail growth..."
        )
    """
    
    # Sentiment constants
    BULLISH = "Bullish"
    BEARISH = "Bearish"
    NEUTRAL = "Neutral"
    
    # TODO: Uncomment for SQLAlchemy
    # __tablename__ = "insights"
    
    # id = Column(Integer, primary_key=True, index=True)
    # stock_id = Column(Integer, ForeignKey("stocks.id"), nullable=False)
    # symbol = Column(String(20), nullable=False, index=True)
    # sentiment = Column(String(20), nullable=False)
    # confidence_score = Column(Float, nullable=False)
    # summary = Column(Text, nullable=False)
    # news_drivers = Column(JSON)  # List of key news factors
    # technical_indicators = Column(JSON)  # RSI, MACD, etc.
    # price_targets = Column(JSON)  # low, mid, high
    # generated_at = Column(DateTime, default=datetime.utcnow, nullable=False)
    # expires_at = Column(DateTime)
    # model_version = Column(String(50))
    # metadata = Column(JSON)
    
    # Relationships
    # stock = relationship("Stock")
    
    def __init__(
        self,
        symbol: str,
        sentiment: str,
        confidence_score: float,
        summary: str,
        stock_id: Optional[int] = None,
        news_drivers: Optional[List[str]] = None,
        technical_indicators: Optional[Dict[str, Any]] = None,
        price_targets: Optional[Dict[str, float]] = None,
        model_version: Optional[str] = None,
    ):
        self.stock_id = stock_id
        self.symbol = symbol.upper()
        self.sentiment = sentiment
        self.confidence_score = confidence_score
        self.summary = summary
        self.news_drivers = news_drivers or []
        self.technical_indicators = technical_indicators or {}
        self.price_targets = price_targets or {}
        self.model_version = model_version
        self.generated_at = datetime.utcnow()
        self.expires_at = None  # Set based on configuration
    
    def to_dict(self) -> dict:
        """Convert to dictionary representation."""
        return {
            "symbol": self.symbol,
            "sentiment": self.sentiment,
            "confidence_score": self.confidence_score,
            "summary": self.summary,
            "news_drivers": self.news_drivers,
            "technical_indicators": self.technical_indicators,
            "price_targets": self.price_targets,
            "generated_at": self.generated_at.isoformat() if self.generated_at else None,
            "model_version": self.model_version,
        }
    
    def is_stale(self, max_age_minutes: int = 60) -> bool:
        """Check if insight is stale and should be regenerated."""
        if self.expires_at:
            return datetime.utcnow() > self.expires_at
        
        age = datetime.utcnow() - self.generated_at
        return age.total_seconds() > (max_age_minutes * 60)
    
    @property
    def is_bullish(self) -> bool:
        """Check if sentiment is bullish."""
        return self.sentiment == self.BULLISH
    
    @property
    def is_bearish(self) -> bool:
        """Check if sentiment is bearish."""
        return self.sentiment == self.BEARISH
    
    @classmethod
    def from_ai_response(cls, symbol: str, response: Dict[str, Any]) -> "Insight":
        """
        Create Insight from AI service response.
        
        Args:
            symbol: Stock symbol
            response: Parsed AI response
        
        Returns:
            Insight instance
        """
        return cls(
            symbol=symbol,
            sentiment=response.get("sentiment", cls.NEUTRAL),
            confidence_score=response.get("confidence_score", 50),
            summary=response.get("summary", ""),
            news_drivers=response.get("news_drivers", []),
            technical_indicators=response.get("technical_indicators", {}),
            price_targets=response.get("price_targets", {}),
        )


class InsightHistory:
    """
    Insight History tracking for analytics.
    
    Tracks how insights change over time for:
    - Accuracy analysis
    - Model improvement
    - User analytics
    """
    
    # TODO: Implement if needed for tracking insight accuracy
    pass
