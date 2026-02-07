"""
News Model

SQLAlchemy ORM model for news articles.
Represents:
- News article metadata
- Content and extracted information
- Sentiment analysis results
- Stock associations
"""

from datetime import datetime
from typing import List, Optional

# TODO: Uncomment when database is configured
# from sqlalchemy import Column, Integer, String, Float, DateTime, Text, JSON, ForeignKey, Table
# from sqlalchemy.orm import relationship
# from database import Base


# News-Stock association table (many-to-many)
# news_stock_association = Table(
#     'news_stock_association',
#     Base.metadata,
#     Column('news_id', Integer, ForeignKey('news_articles.id')),
#     Column('stock_id', Integer, ForeignKey('stocks.id'))
# )


class NewsArticle:
    """
    News Article ORM Model
    
    Stores news articles related to stocks and markets.
    
    Attributes:
        id: Primary key
        title: Article headline
        content: Full article text
        summary: AI-generated summary
        url: Original article URL
        source: News source identifier
        author: Article author
        published_at: Publication timestamp
        sentiment_score: AI sentiment (-1 to 1)
        sentiment_label: Sentiment category
        category: News category
        image_url: Featured image URL
        stocks: Related stocks
        metadata: Additional extracted data
    
    Example:
        article = NewsArticle(
            title="Reliance Q3 Results Beat Estimates",
            url="https://...",
            source="moneycontrol",
            sentiment_score=0.7,
            sentiment_label="positive"
        )
    """
    
    # TODO: Uncomment for SQLAlchemy
    # __tablename__ = "news_articles"
    
    # id = Column(Integer, primary_key=True, index=True)
    # title = Column(String(500), nullable=False)
    # content = Column(Text)
    # summary = Column(Text)
    # url = Column(String(1000), unique=True, nullable=False)
    # source = Column(String(50), nullable=False, index=True)
    # author = Column(String(200))
    # published_at = Column(DateTime, nullable=False, index=True)
    # sentiment_score = Column(Float)  # -1 (bearish) to 1 (bullish)
    # sentiment_label = Column(String(20))  # positive, negative, neutral
    # category = Column(String(50))
    # image_url = Column(String(1000))
    # metadata = Column(JSON)
    # created_at = Column(DateTime, default=datetime.utcnow)
    # updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    # Relationships
    # stocks = relationship("Stock", secondary=news_stock_association)
    
    def __init__(
        self,
        title: str,
        url: str,
        source: str,
        published_at: Optional[datetime] = None,
        content: Optional[str] = None,
        summary: Optional[str] = None,
        author: Optional[str] = None,
        sentiment_score: Optional[float] = None,
        sentiment_label: Optional[str] = None,
        category: Optional[str] = None,
        image_url: Optional[str] = None,
    ):
        self.title = title
        self.url = url
        self.source = source
        self.published_at = published_at or datetime.utcnow()
        self.content = content
        self.summary = summary
        self.author = author
        self.sentiment_score = sentiment_score
        self.sentiment_label = sentiment_label
        self.category = category
        self.image_url = image_url
    
    def to_dict(self) -> dict:
        """Convert to dictionary representation."""
        return {
            "title": self.title,
            "url": self.url,
            "source": self.source,
            "published_at": self.published_at.isoformat() if self.published_at else None,
            "summary": self.summary,
            "author": self.author,
            "sentiment_score": self.sentiment_score,
            "sentiment_label": self.sentiment_label,
            "category": self.category,
            "image_url": self.image_url,
        }
    
    @property
    def is_bullish(self) -> bool:
        """Check if article sentiment is bullish."""
        return self.sentiment_score is not None and self.sentiment_score > 0.2
    
    @property
    def is_bearish(self) -> bool:
        """Check if article sentiment is bearish."""
        return self.sentiment_score is not None and self.sentiment_score < -0.2


class NewsSource:
    """
    News Source ORM Model
    
    Configuration for news sources.
    
    Attributes:
        id: Primary key
        name: Source display name
        source_id: Unique identifier
        base_url: Source website URL
        rss_feed: RSS feed URL
        enabled: Whether source is active
        fetch_interval: Minutes between fetches
        last_fetched: Last successful fetch time
    """
    
    # TODO: Uncomment for SQLAlchemy
    # __tablename__ = "news_sources"
    
    # id = Column(Integer, primary_key=True, index=True)
    # name = Column(String(100), nullable=False)
    # source_id = Column(String(50), unique=True, nullable=False)
    # base_url = Column(String(500))
    # rss_feed = Column(String(500))
    # enabled = Column(Boolean, default=True)
    # fetch_interval = Column(Integer, default=15)  # minutes
    # last_fetched = Column(DateTime)
    # config = Column(JSON)  # Source-specific configuration
    
    pass
