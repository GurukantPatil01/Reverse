import time
from typing import Dict, Any
from sqlalchemy.ext.asyncio import create_async_engine, AsyncEngine, AsyncSession
from sqlalchemy.orm import sessionmaker
from sqlalchemy import text
from app.core.config import settings
from app.core.logging import logger

engine: AsyncEngine | None = None
async_session_maker: sessionmaker | None = None


def init_db() -> None:
    """Initialize SQLAlchemy async engine and session factory."""
    global engine, async_session_maker
    if engine is None:
        logger.info(f"Initializing PostgreSQL engine connection pool to {settings.POSTGRES_HOST}:{settings.POSTGRES_PORT}")
        engine = create_async_engine(
            settings.DATABASE_URL,
            echo=False,
            pool_pre_ping=True,
            pool_size=5,
            max_overflow=10,
        )
        async_session_maker = sessionmaker(
            engine, class_=AsyncSession, expire_on_commit=False
        )


async def close_db() -> None:
    """Close SQLAlchemy engine connection pool on shutdown."""
    global engine
    if engine is not None:
        logger.info("Closing PostgreSQL database engine connection pool...")
        await engine.dispose()
        engine = None


async def check_db_health() -> Dict[str, Any]:
    """Probes PostgreSQL database connection and measures response latency."""
    if engine is None:
        init_db()

    start_time = time.perf_counter()
    try:
        assert engine is not None
        async with engine.connect() as conn:
            result = await conn.execute(text("SELECT 1"))
            val = result.scalar()
            latency_ms = round((time.perf_counter() - start_time) * 1000, 2)
            
            if val == 1:
                return {
                    "status": "healthy",
                    "latency_ms": latency_ms,
                    "database": settings.POSTGRES_DB,
                }
            else:
                return {
                    "status": "unhealthy",
                    "error": "Unexpected query result",
                    "latency_ms": latency_ms,
                }
    except Exception as e:
        logger.error(f"PostgreSQL health check failed: {str(e)}")
        return {
            "status": "unhealthy",
            "error": str(e),
            "latency_ms": round((time.perf_counter() - start_time) * 1000, 2),
        }
