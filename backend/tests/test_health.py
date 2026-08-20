import pytest
from httpx import AsyncClient, ASGITransport
from app.main import app


@pytest.mark.asyncio
async def test_health_endpoint():
    """Test GET /health returns 200 and expected payload format."""
    async with AsyncClient(transport=ASGITransport(app=app), base_url="http://test") as client:
        response = await client.get("/health")
        assert response.status_code == 200
        data = response.json()
        assert data["status"] == "ok"
        assert data["app"] == "REVERSE API"
        assert "version" in data


@pytest.mark.asyncio
async def test_status_endpoint():
    """Test GET /api/v1/status returns 200 and services breakdown."""
    async with AsyncClient(transport=ASGITransport(app=app), base_url="http://test") as client:
        response = await client.get("/api/v1/status")
        assert response.status_code == 200
        data = response.json()
        assert data["status"] in ["healthy", "degraded", "unhealthy"]
        assert "timestamp" in data
        assert "environment" in data
        assert "services" in data
        assert "api" in data["services"]
        assert "postgres" in data["services"]
        assert "redis" in data["services"]
