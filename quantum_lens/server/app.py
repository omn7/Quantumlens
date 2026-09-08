"""
FastAPI Web Server providing scan API endpoints and rendering interactive dashboard.
"""
import os
from pathlib import Path
from typing import Dict, Any, List, Optional
from fastapi import FastAPI, HTTPException, Body
from fastapi.responses import HTMLResponse, JSONResponse
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from quantum_lens.risk.mosca_engine import MoscaEngine, MoscaRiskResult
from quantum_lens.audit.blast_radius_engine import BlastRadiusAlert
from quantum_lens.ai.context_resolver import ContextResolver
from quantum_lens.cbom.builder import CBOMBuilder

from fastapi.staticfiles import StaticFiles

app = FastAPI(title="QuantumLens Dashboard Server", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

WEBSITE_DIST_DIR = Path(__file__).parent.parent.parent / "website" / "dist"
TEMPLATES_DIR = Path(__file__).parent / "templates"

if (WEBSITE_DIST_DIR / "assets").exists():
    app.mount("/assets", StaticFiles(directory=str(WEBSITE_DIST_DIR / "assets")), name="assets")

scan_state: Dict[str, Any] = {
    "target_dir": "",
    "shelf_life_x": 10.0,
    "migration_time_y": 5.0,
    "crqc_timeline_z": 8.0,
    "findings": [],
    "risk_results": [],
    "blast_alerts": [],
    "cbom": {},
    "agility_score": 0.0,
}

mosca_engine = MoscaEngine()
context_resolver = ContextResolver()
cbom_builder = CBOMBuilder()


class RecalculateRequest(BaseModel):
    shelf_life_x: float
    migration_time_y: float
    crqc_timeline_z: float


class RefactorRequest(BaseModel):
    finding_id: str
    file_path: str
    code_snippet: str
    algorithm: str
    target_pqc: str


def set_scan_data(
    target_dir: str,
    shelf_life_x: float,
    migration_time_y: float,
    crqc_timeline_z: float,
    findings: List[Any],
    risk_results: List[MoscaRiskResult],
    blast_alerts: List[BlastRadiusAlert],
    cbom: Dict[str, Any],
    agility_score: float,
):
    """Sets initial scan results in state."""
    scan_state["target_dir"] = target_dir
    scan_state["shelf_life_x"] = shelf_life_x
    scan_state["migration_time_y"] = migration_time_y
    scan_state["crqc_timeline_z"] = crqc_timeline_z
    scan_state["findings"] = findings
    scan_state["risk_results"] = risk_results
    scan_state["blast_alerts"] = blast_alerts
    scan_state["cbom"] = cbom
    scan_state["agility_score"] = agility_score


def _get_dashboard_html() -> str:
    dist_index = WEBSITE_DIST_DIR / "index.html"
    if dist_index.exists():
        with open(dist_index, "r", encoding="utf-8") as f:
            return f.read()
            
    template_path = TEMPLATES_DIR / "index.html"
    if template_path.exists():
        with open(template_path, "r", encoding="utf-8") as f:
            return f.read()
            
    raise HTTPException(status_code=404, detail="Dashboard index.html not found.")


@app.get("/", response_class=HTMLResponse)
async def read_root():
    """Serves single-page interactive dashboard UI built from website folder."""
    return _get_dashboard_html()


@app.get("/api/scan-results")
async def get_scan_results():
    """Returns complete scan findings, blast radius alerts, CBOM, and KPI metrics."""
    risk_data = [r.to_dict() for r in scan_state.get("risk_results", [])]
    blast_data = [b.to_dict() for b in scan_state.get("blast_alerts", [])]

    total_crypto_assets = len(risk_data)
    hndl_critical_count = sum(1 for r in risk_data if r.get("is_hndl_threat"))
    quantum_safe_count = sum(1 for r in risk_data if r.get("is_quantum_safe"))
    blast_alert_count = len(blast_data)

    return JSONResponse(
        content={
            "target_dir": scan_state.get("target_dir", ""),
            "parameters": {
                "shelf_life_x": scan_state.get("shelf_life_x", 10.0),
                "migration_time_y": scan_state.get("migration_time_y", 5.0),
                "crqc_timeline_z": scan_state.get("crqc_timeline_z", 8.0),
            },
            "kpi": {
                "total_crypto_assets": total_crypto_assets,
                "hndl_critical_count": hndl_critical_count,
                "quantum_safe_count": quantum_safe_count,
                "blast_alert_count": blast_alert_count,
                "agility_score": scan_state.get("agility_score", 0.0),
            },
            "risk_results": risk_data,
            "blast_alerts": blast_data,
            "cbom": scan_state.get("cbom", {}),
        }
    )


@app.post("/api/recalculate")
async def recalculate_mosca_threats(req: RecalculateRequest):
    """Recalculates Mosca risk levels on the fly when UI slider values change."""
    findings = scan_state.get("findings", [])
    raw_risk_results = scan_state.get("risk_results", [])

    updated_risk_results = mosca_engine.evaluate_findings(
        findings=[r.finding for r in raw_risk_results] if raw_risk_results else [],
        shelf_life_x=req.shelf_life_x,
        migration_time_y=req.migration_time_y,
        crqc_timeline_z=req.crqc_timeline_z,
    )

    new_agility_score = mosca_engine.calculate_crypto_agility_score(
        findings=[r.finding for r in raw_risk_results] if raw_risk_results else [],
        risk_results=updated_risk_results,
    )

    blast_alerts = scan_state.get("blast_alerts", [])
    updated_cbom = cbom_builder.build_cbom(
        project_name=Path(scan_state.get("target_dir", "Project")).name,
        target_dir=scan_state.get("target_dir", ""),
        risk_results=updated_risk_results,
        blast_alerts=blast_alerts,
    )

    scan_state["shelf_life_x"] = req.shelf_life_x
    scan_state["migration_time_y"] = req.migration_time_y
    scan_state["crqc_timeline_z"] = req.crqc_timeline_z
    scan_state["risk_results"] = updated_risk_results
    scan_state["cbom"] = updated_cbom
    scan_state["agility_score"] = new_agility_score

    risk_data = [r.to_dict() for r in updated_risk_results]
    hndl_critical_count = sum(1 for r in risk_data if r.get("is_hndl_threat"))

    return JSONResponse(
        content={
            "parameters": {
                "shelf_life_x": req.shelf_life_x,
                "migration_time_y": req.migration_time_y,
                "crqc_timeline_z": req.crqc_timeline_z,
            },
            "kpi": {
                "total_crypto_assets": len(risk_data),
                "hndl_critical_count": hndl_critical_count,
                "blast_alert_count": len(blast_alerts),
                "agility_score": new_agility_score,
            },
            "risk_results": risk_data,
            "cbom": updated_cbom,
        }
    )


@app.post("/api/ai/refactor")
async def generate_ai_refactor(req: RefactorRequest):
    """Triggers AI co-pilot context resolver to synthesize PQC migration code and git diff."""
    diff_data = context_resolver.synthesize_pqc_refactor_diff(
        finding_id=req.finding_id,
        file_path=req.file_path,
        current_code=req.code_snippet,
        legacy_cipher=req.algorithm,
        target_pqc=req.target_pqc,
    )
    return JSONResponse(content=diff_data)


@app.get("/{full_path:path}", response_class=HTMLResponse)
async def catch_all(full_path: str):
    """Fallback catch-all route to support React Router single-page navigation."""
    if full_path.startswith("api/"):
        raise HTTPException(status_code=404, detail="API endpoint not found.")
    return _get_dashboard_html()
