"""
Swap `mock_analyze` with real ONNX / Torch / vendor inference.
The worker should remain stateless and idempotent per case_id.
"""

from __future__ import annotations

from dataclasses import dataclass


@dataclass
class AnalysisResult:
    risk_score: float
    ai_summary: str
    heatmap_url: str


def mock_analyze(case_id: str, image_type: str) -> AnalysisResult:
    """Deterministic-ish mock so QA can reason about outcomes without a GPU."""
    seed = sum(ord(c) for c in case_id) % 97 / 97
    base = 0.25 + (seed * 0.55)

    if "ct" in image_type.lower():
        base += 0.08
    if "brain" in image_type.lower() and "mri" in image_type.lower():
        base += 0.12

    risk = float(max(0.05, min(0.95, base)))

    if risk >= 0.65:
        tone = (
            "AI-assisted review prioritizes this study: focal abnormality pattern with elevated "
            "model attention. Correlate with clinical history and standard-of-care diagnostics."
        )
    elif risk >= 0.35:
        tone = (
            "AI-assisted review suggests moderate attention regions. Maintain normal QA sampling "
            "and compare with prior imaging if available."
        )
    else:
        tone = (
            "AI-assisted review shows low model concern on provided inputs. Continue institutional "
            "protocols; physician judgment prevails."
        )

    disclaimer = " This output supports triage only and is not a diagnosis."

    return AnalysisResult(
        risk_score=round(risk, 4),
        ai_summary=tone + disclaimer,
        heatmap_url="/api/placeholder/heatmap",
    )
