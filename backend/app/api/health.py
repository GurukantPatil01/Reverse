import asyncio
from datetime import datetime, timezone
from fastapi import APIRouter, status
from app.core.config import settings
from app.core.db import check_db_health
from app.core.redis import check_redis_health
from app.schemas.health import HealthResponse, SystemStatusResponse, ServiceStatus

router = APIRouter()


@router.get("/health", response_model=HealthResponse, status_code=status.HTTP_200_OK)
async def get_health():
    """Liveness check endpoint returning basic API operational status."""
    return HealthResponse(
        status="ok",
        app="REVERSE API",
        version="0.1.0"
    )


@router.get("/api/v1/status", response_model=SystemStatusResponse, status_code=status.HTTP_200_OK)
async def get_status():
    """Readiness endpoint probing PostgreSQL database and Redis transient status."""
    db_task = asyncio.create_task(check_db_health())
    redis_task = asyncio.create_task(check_redis_health())
    
    db_result, redis_result = await asyncio.gather(db_task, redis_task)

    api_service = ServiceStatus(status="healthy", latency_ms=0.1)
    db_service = ServiceStatus(**db_result)
    redis_service = ServiceStatus(**redis_result)

    overall_status = "healthy"
    if db_service.status != "healthy" or redis_service.status != "healthy":
        overall_status = "degraded" if (db_service.status == "healthy" or redis_service.status == "healthy") else "unhealthy"

    return SystemStatusResponse(
        status=overall_status,
        timestamp=datetime.now(timezone.utc).isoformat(),
        environment=settings.ENVIRONMENT,
        services={
            "api": api_service,
            "postgres": db_service,
            "redis": redis_service,
        }
    )
