import pytest
from app.core.redis import check_redis_health, init_redis, close_redis


@pytest.mark.asyncio
async def test_check_redis_health():
    """Test Redis ping health check probe."""
    init_redis()
    try:
        result = await check_redis_health()
        assert "status" in result
        assert result["status"] in ["healthy", "unhealthy"]
        if result["status"] == "healthy":
            assert "latency_ms" in result
            assert "host" in result
    finally:
        await close_redis()
