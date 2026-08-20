from typing import Dict, Optional
from pydantic import BaseModel, Field


class HealthResponse(BaseModel):
    status: str = Field(..., json_schema_extra={"example": "ok"})
    app: str = Field(..., json_schema_extra={"example": "REVERSE API"})
    version: str = Field(..., json_schema_extra={"example": "0.1.0"})


class ServiceStatus(BaseModel):
    status: str = Field(..., json_schema_extra={"example": "healthy"})
    latency_ms: Optional[float] = Field(None, json_schema_extra={"example": 2.45})
    database: Optional[str] = Field(None, json_schema_extra={"example": "reverse"})
    host: Optional[str] = Field(None, json_schema_extra={"example": "localhost"})
    port: Optional[int] = Field(None, json_schema_extra={"example": 6379})
    error: Optional[str] = Field(None, json_schema_extra={"example": None})


class SystemStatusResponse(BaseModel):
    status: str = Field(..., json_schema_extra={"example": "healthy"})
    timestamp: str = Field(..., json_schema_extra={"example": "2026-08-20T15:45:00Z"})
    environment: str = Field(..., json_schema_extra={"example": "development"})
    services: Dict[str, ServiceStatus]
