"""
Stock Model

SQLAlchemy ORM model for stock data.
Represents:
- Stock metadata (symbol, name, sector, etc.)
- Company information
- Index memberships
"""

from datetime import datetime
from typing import List, Optional

# TODO: Uncomment when database is configured
# from sqlalchemy import Column, Integer, String, Float, DateTime, JSON, ForeignKey, Table
# from sqlalchemy.orm import relationship
# from database import Base


# Stock-Index association table (many-to-many)
# stock_index_association = Table(
#     'stock_index_association',
#     Base.metadata,
#     Column('stock_id', Integer, ForeignKey('stocks.id')),
#     Column('index_id', Integer, ForeignKey('indices.id'))
# )


class Stock:
    """
    Stock ORM Model
    
    Represents an Indian stock listed on NSE/BSE.
    
    Attributes:
        id: Primary key
        symbol: NSE trading symbol (e.g., "RELIANCE")
        name: Full company name
        sector: Industry sector
        industry: Specific industry
        market_cap: Market capitalization in INR
        isin: ISIN code for the stock
        indices: List of indices the stock belongs to
        created_at: Record creation timestamp
        updated_at: Last update timestamp
    
    Example:
        stock = Stock(
            symbol="RELIANCE",
            name="Reliance Industries Limited",
            sector="Oil & Gas",
            market_cap=1930000000000
        )
    """
    
    # TODO: Uncomment for SQLAlchemy
    # __tablename__ = "stocks"
    
    # id = Column(Integer, primary_key=True, index=True)
    # symbol = Column(String(20), unique=True, index=True, nullable=False)
    # name = Column(String(200), nullable=False)
    # sector = Column(String(100))
    # industry = Column(String(100))
    # market_cap = Column(Float)
    # isin = Column(String(20), unique=True)
    # metadata = Column(JSON)  # Additional company info
    # created_at = Column(DateTime, default=datetime.utcnow)
    # updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    # Relationships
    # prices = relationship("StockPrice", back_populates="stock")
    # indices = relationship("Index", secondary=stock_index_association, back_populates="stocks")
    
    def __init__(
        self,
        symbol: str,
        name: str,
        sector: Optional[str] = None,
        industry: Optional[str] = None,
        market_cap: Optional[float] = None,
        isin: Optional[str] = None,
    ):
        self.symbol = symbol.upper()
        self.name = name
        self.sector = sector
        self.industry = industry
        self.market_cap = market_cap
        self.isin = isin
    
    def to_dict(self) -> dict:
        """Convert to dictionary representation."""
        return {
            "symbol": self.symbol,
            "name": self.name,
            "sector": self.sector,
            "industry": self.industry,
            "market_cap": self.market_cap,
            "isin": self.isin,
        }


class StockPrice:
    """
    Stock Price ORM Model
    
    Stores OHLCV data for stocks.
    
    Attributes:
        id: Primary key
        stock_id: Foreign key to Stock
        date: Trading date
        open: Opening price
        high: High price
        low: Low price
        close: Closing price
        volume: Trading volume
        adjusted_close: Dividend-adjusted close
    """
    
    # TODO: Uncomment for SQLAlchemy
    # __tablename__ = "stock_prices"
    
    # id = Column(Integer, primary_key=True, index=True)
    # stock_id = Column(Integer, ForeignKey("stocks.id"), nullable=False)
    # date = Column(DateTime, nullable=False, index=True)
    # open = Column(Float, nullable=False)
    # high = Column(Float, nullable=False)
    # low = Column(Float, nullable=False)
    # close = Column(Float, nullable=False)
    # volume = Column(Integer, nullable=False)
    # adjusted_close = Column(Float)
    
    # Relationships
    # stock = relationship("Stock", back_populates="prices")
    
    def __init__(
        self,
        stock_id: int,
        date: datetime,
        open: float,
        high: float,
        low: float,
        close: float,
        volume: int,
        adjusted_close: Optional[float] = None,
    ):
        self.stock_id = stock_id
        self.date = date
        self.open = open
        self.high = high
        self.low = low
        self.close = close
        self.volume = volume
        self.adjusted_close = adjusted_close or close
    
    def to_dict(self) -> dict:
        """Convert to dictionary representation."""
        return {
            "date": self.date.isoformat(),
            "open": self.open,
            "high": self.high,
            "low": self.low,
            "close": self.close,
            "volume": self.volume,
            "adjusted_close": self.adjusted_close,
        }


class Index:
    """
    Market Index ORM Model
    
    Represents market indices like NIFTY50, SENSEX, etc.
    
    Attributes:
        id: Primary key
        name: Index name
        symbol: Index symbol
        description: Index description
        stocks: Stocks in this index
    """
    
    # TODO: Uncomment for SQLAlchemy
    # __tablename__ = "indices"
    
    # id = Column(Integer, primary_key=True, index=True)
    # name = Column(String(100), nullable=False)
    # symbol = Column(String(20), unique=True, nullable=False)
    # description = Column(String(500))
    
    # Relationships
    # stocks = relationship("Stock", secondary=stock_index_association, back_populates="indices")
    
    pass
