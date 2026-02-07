"""
Database Configuration and Connection

This module handles:
- SQLAlchemy engine and session management
- Database connection pooling
- Migration utilities (via Alembic)

Usage:
    from database import get_db, engine

    # In FastAPI dependencies
    async def get_data(db: Session = Depends(get_db)):
        ...
"""

from sqlalchemy import create_engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker

# TODO: Load from environment variables
DATABASE_URL = "postgresql://user:password@localhost:5432/stockai_india"

# SQLAlchemy engine configuration
# TODO: Configure connection pooling for production
engine = create_engine(
    DATABASE_URL,
    pool_pre_ping=True,  # Enable connection health checks
    pool_size=5,
    max_overflow=10,
)

# Session factory
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

# Base class for ORM models
Base = declarative_base()


def get_db():
    """
    Dependency function to get database session.
    
    Yields:
        Session: SQLAlchemy database session
    
    Usage:
        @app.get("/items")
        async def get_items(db: Session = Depends(get_db)):
            return db.query(Item).all()
    """
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


async def init_db():
    """
    Initialize database tables.
    
    Call this on application startup to create all tables.
    For production, use Alembic migrations instead.
    """
    # TODO: Import all models here to ensure they're registered
    # from models import stock, news, insight
    
    Base.metadata.create_all(bind=engine)


async def check_db_health():
    """
    Check database connection health.
    
    Returns:
        dict: Health status with connection info
    """
    try:
        db = SessionLocal()
        db.execute("SELECT 1")
        db.close()
        return {"status": "healthy", "connected": True}
    except Exception as e:
        return {"status": "unhealthy", "connected": False, "error": str(e)}
