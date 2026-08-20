import pytest
from app.core.db import check_db_health, init_db, close_db


@pytest.mark.asyncio
async def test_check_db_health():
    """Test PostgreSQL database health check probe."""
    init_db()
    try:
        result = await check_db_health()
        assert "status" in result
        assert result["status"] in ["healthy", "unhealthy"]
        if result["status"] == "healthy":
            assert result["database"] == "reverse"
            assert "latency_ms" in result
    finally:
        await close_db()
