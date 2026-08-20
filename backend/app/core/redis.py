import time
from typing import Dict, Any
from redis.asyncio import Redis, from_url
from app.core.config import settings
from app.core.logging import logger

redis_client: Redis | None = None


def init_redis() -> None:
    """Initialize Redis asyncio client."""
    global redis_client
    if redis_client is None:
        logger.info(f"Initializing Redis connection client to {settings.REDIS_HOST}:{settings.REDIS_PORT}")
        redis_client = from_url(
            settings.REDIS_URL,
            encoding="utf-8",
            decode_responses=True,
            socket_timeout=5.0,
        )


async def close_redis() -> None:
    """Close Redis client connection pool cleanly."""
    global redis_client
    if redis_client is not None:
        logger.info("Closing Redis client connection...")
        await redis_client.aclose()
        redis_client = None


async def check_redis_health() -> Dict[str, Any]:
    """Probes Redis connection with PING command and measures response latency."""
    if redis_client is None:
        init_redis()

    start_time = time.perf_counter()
    try:
        assert redis_client is not None
        response = await redis_client.ping()
        latency_ms = round((time.perf_counter() - start_time) * 1000, 2)
        
        if response is True or response == "PONG":
            return {
                "status": "healthy",
                "latency_ms": latency_ms,
                "host": settings.REDIS_HOST,
                "port": settings.REDIS_PORT,
            }
        else:
            return {
                "status": "unhealthy",
                "error": "Redis ping did not respond with PONG",
                "latency_ms": latency_ms,
            }
    except Exception as e:
        logger.error(f"Redis health check failed: {str(e)}")
        return {
            "status": "unhealthy",
            "error": str(e),
            "latency_ms": round((time.perf_counter() - start_time) * 1000, 2),
        }
