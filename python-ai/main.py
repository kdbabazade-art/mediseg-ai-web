from __future__ import annotations

import asyncio
from typing import Any

import httpx
from fastapi import BackgroundTasks, FastAPI
from pydantic import BaseModel, ConfigDict, Field
from pydantic_settings import BaseSettings, SettingsConfigDict

from model import mock_analyze


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    host: str = "0.0.0.0"
    port: int = 8080
    callback_timeout_seconds: float = 30.0


settings = Settings()
app = FastAPI(title="MediSeg AI — Inference Worker", version="0.1.0")


class AnalyzeRequest(BaseModel):
    model_config = ConfigDict(populate_by_name=True)

    case_id: str = Field(alias="caseId")
    image_url: str = Field(alias="imageUrl")
    image_type: str = Field(alias="imageType")
    callback_url: str = Field(alias="callbackUrl")
    callback_secret: str = Field(alias="callbackSecret")


@app.get("/health")
async def health() -> dict[str, str]:
    return {"status": "ok"}


async def _run_job(payload: AnalyzeRequest) -> None:
    await asyncio.sleep(1.2)  # simulate queue + GPU delay
    result = mock_analyze(payload.case_id, payload.image_type)
    body: dict[str, Any] = {
        "caseId": payload.case_id,
        "riskScore": result.risk_score,
        "aiSummary": result.ai_summary,
        "heatmapUrl": result.heatmap_url,
    }
    headers = {"x-analyze-secret": payload.callback_secret, "Content-Type": "application/json"}

    async with httpx.AsyncClient(timeout=settings.callback_timeout_seconds) as client:
        try:
            resp = await client.post(payload.callback_url, json=body, headers=headers)
            resp.raise_for_status()
        except httpx.HTTPError as exc:
            # Log to your collector in production
            print(f"[mediseg-ai] callback failed: {exc}")  # noqa: T201


@app.post("/analyze")
async def analyze(payload: AnalyzeRequest, tasks: BackgroundTasks) -> dict[str, str]:
    """
    Accepts analysis jobs from the Next.js app, simulates inference, then POSTs results
    to the signed callback route.
    """

    tasks.add_task(_run_job, payload)
    return {"status": "accepted"}


if __name__ == "__main__":
    import uvicorn

    uvicorn.run("main:app", host=settings.host, port=settings.port, reload=True)
