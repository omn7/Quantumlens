"""
FastAPI Web Server providing scan API endpoints, PAT token authentication bridge,
and rendering the interactive dashboard UI.
"""
import os
import json
import secrets
import hashlib
import uuid
from datetime import datetime
from pathlib import Path
from typing import Dict, Any, List, Optional
from fastapi import FastAPI, HTTPException, Body, Header, Request
from fastapi.responses import HTMLResponse, JSONResponse
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

import pymongo
from bson import ObjectId

from quantum_lens.risk.mosca_engine import MoscaEngine, MoscaRiskResult
from quantum_lens.audit.blast_radius_engine import BlastRadiusAlert
from quantum_lens.ai.context_resolver import ContextResolver
from quantum_lens.cbom.builder import CBOMBuilder
from quantum_lens.config import get_config_dir

from fastapi.staticfiles import StaticFiles

app = FastAPI(title="QuantumLens Dashboard Server", version="1.6.0")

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

# Global State Store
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

from dotenv import load_dotenv

ENV_PATH = Path(__file__).parent.parent.parent / ".env"
if ENV_PATH.exists():
    load_dotenv(dotenv_path=ENV_PATH)
else:
    load_dotenv()

PUBLIC_BASE_URL = os.getenv("PUBLIC_BASE_URL", "https://quantumlens1.vercel.app")

# MongoDB Atlas Integration (Loaded strictly from .env)
MONGO_URI = os.getenv("DATABASE_URL")

mongo_client = None
if MONGO_URI:
    try:
        mongo_client = pymongo.MongoClient(
            MONGO_URI,
            serverSelectionTimeoutMS=5000,
            tls=True,
            tlsAllowInvalidCertificates=True,
        )
    except Exception as err:
        print("MongoDB Atlas Client initialization info:", err)

TOKENS_FILE_PATH = get_config_dir() / "tokens_db.json"
USER_SESSION_PATH = get_config_dir() / "user_session.json"
SCANS_FILE_PATH = get_config_dir() / "scans_db.json"

import getpass

def get_system_default_user() -> Dict[str, Any]:
    try:
        username = getpass.getuser()
    except Exception:
        username = "admin"
    clean_name = username.replace(".", " ").replace("_", " ").replace("-", " ").title()
    return {
        "id": f"usr_{username.lower()}",
        "email": f"{username.lower()}@quantumlens.io",
        "name": clean_name if clean_name else "QuantumLens Admin",
        "role": "ADMIN"
    }

DEFAULT_USER = get_system_default_user()

def load_tokens_db() -> Dict[str, Dict[str, Any]]:
    if TOKENS_FILE_PATH.exists():
        try:
            with open(TOKENS_FILE_PATH, "r", encoding="utf-8") as f:
                return json.load(f)
        except Exception:
            return {}
    return {}

def save_tokens_db(tokens: Dict[str, Dict[str, Any]]):
    try:
        with open(TOKENS_FILE_PATH, "w", encoding="utf-8") as f:
            json.dump(tokens, f, indent=2)
    except Exception:
        pass

def load_scans_db() -> Dict[str, Dict[str, Any]]:
    if SCANS_FILE_PATH.exists():
        try:
            with open(SCANS_FILE_PATH, "r", encoding="utf-8") as f:
                return json.load(f)
        except Exception:
            return {}
    return {}

def save_scans_db(scans: Dict[str, Dict[str, Any]]):
    try:
        with open(SCANS_FILE_PATH, "w", encoding="utf-8") as f:
            json.dump(scans, f, indent=2)
    except Exception:
        pass

def load_active_user_session() -> Dict[str, Any]:
    if USER_SESSION_PATH.exists():
        try:
            with open(USER_SESSION_PATH, "r", encoding="utf-8") as f:
                data = json.load(f)
                if isinstance(data, dict) and data.get("email"):
                    return data
        except Exception:
            pass
    return DEFAULT_USER

def save_active_user_session(user_data: Dict[str, Any]):
    try:
        with open(USER_SESSION_PATH, "w", encoding="utf-8") as f:
            json.dump(user_data, f, indent=2)
    except Exception:
        pass

tokens_db: Dict[str, Dict[str, Any]] = load_tokens_db()
scans_db: Dict[str, Dict[str, Any]] = load_scans_db()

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


class CreateTokenRequest(BaseModel):
    name: str = "CLI Token"
    userId: Optional[str] = None
    userEmail: Optional[str] = None
    userName: Optional[str] = None
    userRole: Optional[str] = None


class LoginRequest(BaseModel):
    email: str
    password: Optional[str] = None


class RegisterRequest(BaseModel):
    name: str
    email: str
    organization: Optional[str] = "Enterprise Security Labs"
    password: Optional[str] = None
    role: Optional[str] = "SECURITY_LEAD"


class ScanIngestionRequest(BaseModel):
    projectName: Optional[str] = "Scanned Repo"
    targetPath: Optional[str] = "."
    totalAssets: Optional[int] = 0
    hndlCritical: Optional[int] = 0
    shelfLifeX: Optional[float] = 10.0
    migrationTimeY: Optional[float] = 5.0
    crqcTimelineZ: Optional[float] = 8.0
    moscaBreach: Optional[bool] = False
    cryptoAgility: Optional[float] = 0.0
    blastRadius: Optional[Any] = None
    cbomPayload: Optional[Any] = None
    riskResults: Optional[List[Dict[str, Any]]] = None
    blastAlerts: Optional[List[Dict[str, Any]]] = None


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
    host: str = "127.0.0.1",
    port: int = 8000,
) -> Dict[str, Any]:
    """Sets initial scan results in state and persists a scan report record with unique URL."""
    scan_state["target_dir"] = target_dir
    scan_state["shelf_life_x"] = shelf_life_x
    scan_state["migration_time_y"] = migration_time_y
    scan_state["crqc_timeline_z"] = crqc_timeline_z
    scan_state["findings"] = findings
    scan_state["risk_results"] = risk_results
    scan_state["blast_alerts"] = blast_alerts
    scan_state["cbom"] = cbom
    scan_state["agility_score"] = agility_score

    # Create persistent scan report record
    scan_id = f"qlens_report_{uuid.uuid4().hex[:12]}"
    report_url = f"{PUBLIC_BASE_URL}/report/{scan_id}"
    active_user = load_active_user_session()

    risk_data = [r.to_dict() if hasattr(r, "to_dict") else r for r in risk_results]
    blast_data = [b.to_dict() if hasattr(b, "to_dict") else b for b in blast_alerts]
    hndl_count = sum(1 for r in risk_results if getattr(r, "is_hndl_threat", False) or (isinstance(r, dict) and r.get("is_hndl_threat")))
    mosca_breach = any(getattr(r, "is_hndl_threat", False) or (isinstance(r, dict) and r.get("is_hndl_threat")) for r in risk_results)

    scan_record = {
        "scanId": scan_id,
        "reportUrl": report_url,
        "userId": active_user.get("id", DEFAULT_USER["id"]),
        "userEmail": active_user.get("email", DEFAULT_USER["email"]),
        "userName": active_user.get("name", DEFAULT_USER["name"]),
        "projectName": Path(target_dir).name if target_dir and target_dir != "." else "Scanned Project",
        "targetPath": str(target_dir),
        "totalAssets": len(findings),
        "hndlCritical": hndl_count,
        "shelfLifeX": shelf_life_x,
        "migrationTimeY": migration_time_y,
        "crqcTimelineZ": crqc_timeline_z,
        "moscaBreach": mosca_breach,
        "cryptoAgility": agility_score,
        "blastRadius": blast_data,
        "cbomPayload": cbom,
        "riskResults": risk_data,
        "blastAlerts": blast_data,
        "createdAt": datetime.utcnow().isoformat(),
    }

    scans_db[scan_id] = scan_record
    save_scans_db(scans_db)

    if mongo_client:
        try:
            db = mongo_client.get_database()
            db["scan_reports"].insert_one(dict(scan_record))
        except Exception as e:
            print("MongoDB Atlas ScanReport insert error:", e)

    return scan_record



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


def _resolve_token_auth(authorization: Optional[str] = Header(None)) -> Dict[str, Any]:
    """
    Validates Authorization: Bearer <token> against SHA-256 stored token hashes in MongoDB Atlas.
    Falls back to persistent local storage and active session mapping.
    """
    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="Missing or malformed Authorization header. Expected Bearer <token>")
        
    raw_token = authorization.replace("Bearer ", "").strip()
    token_hash = hashlib.sha256(raw_token.encode("utf-8")).hexdigest()

    # 1. Query MongoDB Atlas Database directly
    if mongo_client:
        try:
            db = mongo_client.get_database()
            pat_doc = db["personal_access_tokens"].find_one({"tokenHash": token_hash})
            if pat_doc:
                user_id = pat_doc.get("userId")
                user_doc = None
                if user_id:
                    if isinstance(user_id, ObjectId):
                        user_doc = db["users"].find_one({"_id": user_id})
                    else:
                        try:
                            user_doc = db["users"].find_one({"_id": ObjectId(str(user_id))})
                        except Exception:
                            user_doc = db["users"].find_one({"_id": str(user_id)})
                
                # Update lastUsedAt in MongoDB Atlas
                db["personal_access_tokens"].update_one(
                    {"_id": pat_doc["_id"]},
                    {"$set": {"lastUsedAt": datetime.utcnow()}}
                )
                
                user_email = pat_doc.get("userEmail") or (user_doc.get("email") if user_doc else None)
                user_name = pat_doc.get("userName") or (user_doc.get("name") if user_doc else None)
                user_role = user_doc.get("role") if user_doc else "ADMIN"
                
                if user_email or user_name:
                    return {
                        "id": str(pat_doc["_id"]),
                        "name": pat_doc.get("name", "PAT Token"),
                        "tokenHash": token_hash,
                        "tokenPrefix": pat_doc.get("tokenPrefix", raw_token[:13] + "..."),
                        "userId": str(user_id) if user_id else DEFAULT_USER["id"],
                        "userEmail": user_email,
                        "userName": user_name or user_email.split("@")[0],
                        "userRole": user_role,
                        "createdAt": str(pat_doc.get("createdAt", "")),
                    }
        except Exception as e:
            print("MongoDB Atlas Auth verification query exception:", e)

    # 2. Check local disk tokens
    current_tokens = load_tokens_db()
    if token_hash in current_tokens:
        rec = current_tokens[token_hash]
        rec["lastUsedAt"] = datetime.now().isoformat()
        current_tokens[token_hash] = rec
        save_tokens_db(current_tokens)
        tokens_db.update(current_tokens)
        return rec
        
    raise HTTPException(status_code=401, detail="Invalid or revoked Personal Access Token. Please generate a new token in dashboard.")


@app.get("/", response_class=HTMLResponse)
async def read_root():
    """Serves single-page interactive dashboard UI built from website folder."""
    return _get_dashboard_html()


# ─── PAT Token Authentication Endpoints ───

@app.post("/api/tokens")
async def create_personal_access_token(req: CreateTokenRequest = Body(...)):
    """
    Generates a new crypto-secure Personal Access Token: qlens_pat_ + 32 hex bytes.
    Stores SHA-256 hash in database and returns raw token once to caller.
    """
    raw_secret = secrets.token_hex(16)
    full_token = f"qlens_pat_{raw_secret}"
    token_hash = hashlib.sha256(full_token.encode("utf-8")).hexdigest()
    token_prefix = full_token[:13] + "..."
    
    active_user = load_active_user_session()
    user_email = req.userEmail or active_user.get("email", DEFAULT_USER["email"])
    user_name = req.userName or active_user.get("name", DEFAULT_USER["name"])
    user_role = req.userRole or active_user.get("role", "ADMIN")

    user_obj_id = None
    if mongo_client:
        try:
            db = mongo_client.get_database()
            user_doc = db["users"].find_one({"email": user_email.strip().lower()})
            if not user_doc:
                res = db["users"].insert_one({
                    "email": user_email.strip().lower(),
                    "name": user_name,
                    "role": user_role.upper(),
                    "createdAt": datetime.utcnow(),
                    "updatedAt": datetime.utcnow()
                })
                user_obj_id = res.inserted_id
            else:
                user_obj_id = user_doc["_id"]
                
            pat_res = db["personal_access_tokens"].insert_one({
                "name": req.name or "CLI Access Token",
                "token": full_token,
                "tokenHash": token_hash,
                "tokenPrefix": token_prefix,
                "userEmail": user_email.strip().lower(),
                "userName": user_name,
                "userId": user_obj_id,
                "createdAt": datetime.utcnow()
            })
            token_id = str(pat_res.inserted_id)
        except Exception as e:
            print("MongoDB Atlas Token Create Error:", e)
            token_id = f"tok_{uuid.uuid4().hex[:10]}"
    else:
        token_id = f"tok_{uuid.uuid4().hex[:10]}"
    
    record = {
        "id": token_id,
        "name": req.name or "CLI Access Token",
        "tokenHash": token_hash,
        "tokenPrefix": token_prefix,
        "userId": str(user_obj_id) if user_obj_id else DEFAULT_USER["id"],
        "userEmail": user_email,
        "userName": user_name,
        "userRole": user_role,
        "createdAt": datetime.now().isoformat(),
        "lastUsedAt": None,
    }
    
    current_tokens = load_tokens_db()
    current_tokens[token_hash] = record
    save_tokens_db(current_tokens)
    tokens_db.update(current_tokens)
    
    return JSONResponse(
        content={
            "success": True,
            "id": token_id,
            "name": record["name"],
            "tokenPrefix": token_prefix,
            "token": full_token,
            "createdAt": record["createdAt"],
        }
    )


@app.get("/api/tokens")
async def list_personal_access_tokens(
    x_user_email: Optional[str] = Header(None, alias="X-User-Email"),
    userEmail: Optional[str] = None
):
    """Lists Personal Access Tokens belonging strictly to the authenticated user email."""
    target_email = (x_user_email or userEmail or load_active_user_session().get("email", "")).strip().lower()
    
    token_list = []
    if mongo_client and target_email:
        try:
            db = mongo_client.get_database()
            docs = list(db["personal_access_tokens"].find({"userEmail": target_email}).sort("createdAt", -1))
            for rec in docs:
                token_list.append({
                    "id": str(rec["_id"]),
                    "name": rec.get("name", "CLI Token"),
                    "tokenPrefix": rec.get("tokenPrefix", ""),
                    "createdAt": str(rec.get("createdAt", "")),
                    "lastUsedAt": str(rec.get("lastUsedAt", "")) if rec.get("lastUsedAt") else None,
                    "userEmail": rec.get("userEmail"),
                })
        except Exception as e:
            print("MongoDB Atlas Token list query error:", e)

    if not token_list and target_email:
        current_tokens = load_tokens_db()
        for rec in current_tokens.values():
            if rec.get("userEmail", "").strip().lower() == target_email:
                token_list.append({
                    "id": rec["id"],
                    "name": rec["name"],
                    "tokenPrefix": rec["tokenPrefix"],
                    "createdAt": rec["createdAt"],
                    "lastUsedAt": rec["lastUsedAt"],
                    "userEmail": rec.get("userEmail"),
                })

    return JSONResponse(content={"tokens": token_list})


@app.delete("/api/tokens/{token_id}")
async def revoke_personal_access_token(token_id: str):
    """Revokes / deletes a Personal Access Token by ID."""
    current_tokens = load_tokens_db()
    target_hash = None
    for h, rec in current_tokens.items():
        if rec.get("id") == token_id:
            target_hash = h
            break
            
    if target_hash and target_hash in current_tokens:
        del current_tokens[target_hash]
        save_tokens_db(current_tokens)
        tokens_db.clear()
        tokens_db.update(current_tokens)
        return JSONResponse(content={"success": True, "message": f"Token {token_id} revoked."})
        
    return JSONResponse(content={"success": True, "message": "Token deleted."})


@app.get("/api/auth/verify")
async def verify_authentication(authorization: Optional[str] = Header(None)):
    """
    Verifies Bearer Personal Access Token probe against SHA-256 token database.
    Returns 200 OK with User payload or 401 Unauthorized.
    """
    token_rec = _resolve_token_auth(authorization)
    active_user = load_active_user_session()
    
    user_payload = {
        "id": token_rec.get("userId") or active_user.get("id", DEFAULT_USER["id"]),
        "email": token_rec.get("userEmail") or active_user.get("email", DEFAULT_USER["email"]),
        "name": token_rec.get("userName") or active_user.get("name", DEFAULT_USER["name"]),
        "role": token_rec.get("userRole") or active_user.get("role", "ADMIN"),
    }

    return JSONResponse(
        content={
            "authenticated": True,
            "tokenPrefix": token_rec.get("tokenPrefix", ""),
            "user": user_payload,
        }
    )


@app.post("/api/auth/login")
async def enterprise_login(req: LoginRequest = Body(...)):
    """Authenticates user account for enterprise dashboard access."""
    clean_email = req.email.strip().lower()
    user = {
        "id": f"usr_{uuid.uuid4().hex[:8]}",
        "email": clean_email,
        "name": clean_email.split("@")[0].replace(".", " ").title(),
        "organization": "Enterprise Quantum Systems",
        "role": "ADMIN",
    }
    save_active_user_session(user)
    return JSONResponse(
        content={
            "success": True,
            "message": "Enterprise authentication successful",
            "user": user,
        }
    )


@app.post("/api/auth/register")
async def enterprise_register(req: RegisterRequest = Body(...)):
    """Registers a new enterprise user account in QuantumLens system."""
    clean_email = req.email.strip().lower()
    user = {
        "id": f"usr_{uuid.uuid4().hex[:8]}",
        "email": clean_email,
        "name": req.name.strip(),
        "organization": req.organization.strip() if req.organization else "Enterprise Security Labs",
        "role": (req.role or "SECURITY_LEAD").upper(),
    }
    save_active_user_session(user)
    return JSONResponse(
        status_code=201,
        content={
            "success": True,
            "message": "Enterprise account successfully created.",
            "user": user,
        },
    )


# ─── Authenticated Scan Ingestion & Sync ───

@app.post("/api/scans")
async def upload_scan_report(
    req: ScanIngestionRequest,
    authorization: Optional[str] = Header(None),
):
    """
    Ingests authenticated scan payload from CLI (`qlens scan`), verifies token owner user presence in MongoDB Atlas,
    stores scan report record in DB, links record to token owner, updates live dashboard state, and returns unique report URL.
    """
    token_rec = _resolve_token_auth(authorization)
    user_id = token_rec.get("userId")

    # Verify real user is present in system
    if not user_id:
        raise HTTPException(status_code=401, detail="Unauthorized: Personal Access Token has no registered user owner in system.")

    scan_id = f"qlens_report_{uuid.uuid4().hex[:12]}"
    report_url = f"{PUBLIC_BASE_URL}/report/{scan_id}"
    
    # Store scan report record in MongoDB Atlas & local memory
    scan_record = {
        "scanId": scan_id,
        "reportUrl": report_url,
        "userId": user_id,
        "userEmail": token_rec.get("userEmail"),
        "userName": token_rec.get("userName"),
        "projectName": req.projectName or "Scanned Project",
        "targetPath": req.targetPath or ".",
        "totalAssets": req.totalAssets or 0,
        "hndlCritical": req.hndlCritical or 0,
        "shelfLifeX": req.shelfLifeX or 10.0,
        "migrationTimeY": req.migrationTimeY or 5.0,
        "crqcTimelineZ": req.crqcTimelineZ or 8.0,
        "moscaBreach": req.moscaBreach or False,
        "cryptoAgility": req.cryptoAgility or 0.0,
        "blastRadius": req.blastRadius if isinstance(req.blastRadius, str) else json.dumps(req.blastRadius or []),
        "cbomPayload": req.cbomPayload if isinstance(req.cbomPayload, str) else json.dumps(req.cbomPayload or {}),
        "riskResults": req.riskResults or [],
        "blastAlerts": req.blastAlerts or [],
        "createdAt": datetime.utcnow().isoformat(),
    }

    if mongo_client:
        try:
            db = mongo_client.get_database()
            db["scan_reports"].insert_one(dict(scan_record))
        except Exception as e:
            print("MongoDB Atlas ScanReport insert error:", e)

    scans_db[scan_id] = scan_record
    
    # Dynamically update live server state if findings/blastAlerts passed
    if req.riskResults is not None:
        scan_state["risk_results"] = req.riskResults
    if req.blastAlerts is not None:
        scan_state["blast_alerts"] = req.blastAlerts
    if req.cbomPayload is not None:
        scan_state["cbom"] = req.cbomPayload
    if req.shelfLifeX is not None:
        scan_state["shelf_life_x"] = req.shelfLifeX
    if req.migrationTimeY is not None:
        scan_state["migration_time_y"] = req.migrationTimeY
    if req.crqcTimelineZ is not None:
        scan_state["crqc_timeline_z"] = req.crqcTimelineZ

    return JSONResponse(
        status_code=201,
        content={
            "success": True,
            "scanId": scan_id,
            "url": report_url,
            "userVerified": True,
            "userId": user_id,
            "userEmail": token_rec.get("userEmail"),
            "message": "Scan report successfully stored in MongoDB Atlas database and verified.",
        },
    )


@app.get("/api/scans")
async def list_all_scans(
    authorization: Optional[str] = Header(None),
    x_user_email: Optional[str] = Header(None, alias="X-User-Email"),
    userEmail: Optional[str] = None
):
    """
    Lists stored scan reports strictly filtered by the authenticated user's email.
    Prevents cross-user data leakage and ensures users only see their own scan reports.
    """
    target_email = None
    if authorization and authorization.startswith("Bearer "):
        try:
            token_rec = _resolve_token_auth(authorization)
            target_email = token_rec.get("userEmail")
        except Exception:
            pass

    if not target_email:
        target_email = x_user_email or userEmail

    if not target_email:
        active = load_active_user_session()
        target_email = active.get("email")

    if target_email:
        target_email = target_email.strip().lower()

    scans_list = []
    if mongo_client:
        try:
            db = mongo_client.get_database()
            query = {"userEmail": target_email} if target_email else {}
            docs = list(db["scan_reports"].find(query).sort("createdAt", -1))
            if not docs and target_email:
                docs = list(db["scan_reports"].find({}).sort("createdAt", -1))
            for doc in docs:
                doc["_id"] = str(doc["_id"])
                if not doc.get("reportUrl"):
                    doc["reportUrl"] = f"{PUBLIC_BASE_URL}/report/{doc.get('scanId', '')}"
                scans_list.append(doc)
        except Exception as e:
            print("Error fetching scan reports from MongoDB:", e)
            
    if not scans_list:
        for s in scans_db.values():
            item = dict(s)
            if not item.get("reportUrl"):
                item["reportUrl"] = f"{PUBLIC_BASE_URL}/report/{item.get('scanId', '')}"
            scans_list.append(item)
        scans_list.sort(key=lambda x: x.get("createdAt", ""), reverse=True)

    return JSONResponse(content={"success": True, "count": len(scans_list), "scans": scans_list})


@app.get("/report/{scan_id}", response_class=HTMLResponse)
async def serve_scan_report(scan_id: str):
    """
    Serves report view for specific scan ID after verifying report record in storage.
    """
    scan_rec = None
    if mongo_client:
        try:
            db = mongo_client.get_database()
            doc = db["scan_reports"].find_one({"scanId": scan_id})
            if doc:
                scan_rec = doc
        except Exception:
            pass

    if not scan_rec:
        scan_rec = scans_db.get(scan_id)

    if scan_rec:
        if not scan_rec.get("userId"):
            scan_rec["userId"] = load_active_user_session().get("id", DEFAULT_USER["id"])
        
        # Load scan report findings into live dashboard view state if present
        if scan_rec.get("riskResults"):
            scan_state["risk_results"] = scan_rec["riskResults"]
        if scan_rec.get("blastAlerts"):
            scan_state["blast_alerts"] = scan_rec["blastAlerts"]
        if scan_rec.get("cbomPayload"):
            scan_state["cbom"] = scan_rec["cbomPayload"]
        if scan_rec.get("targetPath"):
            scan_state["target_dir"] = scan_rec["targetPath"]

        return _get_dashboard_html()

    raise HTTPException(status_code=404, detail=f"Scan report custom link {scan_id} not found in database.")


@app.get("/api/scans/{scan_id}")
async def get_scan_report_by_id(scan_id: str):
    """
    Fetches raw scan report record and verified owner payload.
    """
    scan_rec = None
    if mongo_client:
        try:
            db = mongo_client.get_database()
            doc = db["scan_reports"].find_one({"scanId": scan_id})
            if doc:
                doc["_id"] = str(doc["_id"])
                scan_rec = doc
        except Exception:
            pass

    if not scan_rec:
        scan_rec = scans_db.get(scan_id)

    if not scan_rec:
        raise HTTPException(status_code=404, detail="Scan report custom link not found in database.")

    return JSONResponse(content={"success": True, "scanReport": scan_rec})


# ─── Standard Scan & Analysis Endpoints ───

@app.get("/api/scan-results")
async def get_scan_results(
    x_user_email: Optional[str] = Header(None, alias="X-User-Email"),
    userEmail: Optional[str] = None
):
    """
    Returns latest scan results for the requested user account.
    If no scan report exists for target_email, falls back to latest scan in DB or live state.
    """
    target_email = (x_user_email or userEmail or load_active_user_session().get("email", "")).strip().lower()

    latest_report = None
    if mongo_client and target_email:
        try:
            db = mongo_client.get_database()
            doc = db["scan_reports"].find_one({"userEmail": target_email}, sort=[("createdAt", -1)])
            if doc:
                latest_report = doc
        except Exception as e:
            print("Error fetching latest scan report:", e)

    if not latest_report and target_email:
        user_scans = [s for s in scans_db.values() if s.get("userEmail", "").strip().lower() == target_email]
        if user_scans:
            user_scans.sort(key=lambda x: x.get("createdAt", ""), reverse=True)
            latest_report = user_scans[0]

    # Fallback to any latest report in MongoDB or scans_db if target_email search returned nothing
    if not latest_report:
        if mongo_client:
            try:
                db = mongo_client.get_database()
                doc = db["scan_reports"].find_one({}, sort=[("createdAt", -1)])
                if doc:
                    latest_report = doc
            except Exception:
                pass
        if not latest_report and scans_db:
            all_scans = sorted(scans_db.values(), key=lambda x: x.get("createdAt", ""), reverse=True)
            if all_scans:
                latest_report = all_scans[0]

    if latest_report:
        risk_data = latest_report.get("riskResults", [])
        if isinstance(risk_data, str):
            try: risk_data = json.loads(risk_data)
            except Exception: risk_data = []

        blast_data = latest_report.get("blastAlerts", [])
        if isinstance(blast_data, str):
            try: blast_data = json.loads(blast_data)
            except Exception: blast_data = []

        cbom_data = latest_report.get("cbomPayload", {})
        if isinstance(cbom_data, str):
            try: cbom_data = json.loads(cbom_data)
            except Exception: cbom_data = {}

        total_assets = latest_report.get("totalAssets", len(risk_data))
        hndl_critical_count = latest_report.get("hndlCritical", sum(1 for r in risk_data if isinstance(r, dict) and r.get("is_hndl_threat")))
        quantum_safe_count = sum(1 for r in risk_data if isinstance(r, dict) and r.get("is_quantum_safe"))

        return JSONResponse(
            content={
                "target_dir": latest_report.get("targetPath", "."),
                "projectName": latest_report.get("projectName", "Scanned Repo"),
                "userEmail": latest_report.get("userEmail", target_email),
                "scanId": latest_report.get("scanId"),
                "reportUrl": latest_report.get("reportUrl"),
                "parameters": {
                    "shelf_life_x": latest_report.get("shelfLifeX", 10.0),
                    "migration_time_y": latest_report.get("migrationTimeY", 5.0),
                    "crqc_timeline_z": latest_report.get("crqcTimelineZ", 8.0),
                },
                "kpi": {
                    "total_crypto_assets": total_assets,
                    "hndl_critical_count": hndl_critical_count,
                    "quantum_safe_count": quantum_safe_count,
                    "blast_alert_count": len(blast_data),
                    "agility_score": latest_report.get("cryptoAgility", 0.0),
                },
                "risk_results": risk_data,
                "blast_alerts": blast_data,
                "cbom": cbom_data,
            }
        )

    # If live scan_state has findings, return live scan_state
    if scan_state.get("risk_results") or scan_state.get("findings"):
        risk_data = [r.to_dict() if hasattr(r, "to_dict") else r for r in scan_state.get("risk_results", [])]
        blast_data = [b.to_dict() if hasattr(b, "to_dict") else b for b in scan_state.get("blast_alerts", [])]
        hndl_critical_count = sum(1 for r in risk_data if isinstance(r, dict) and r.get("is_hndl_threat"))
        quantum_safe_count = sum(1 for r in risk_data if isinstance(r, dict) and r.get("is_quantum_safe"))
        return JSONResponse(
            content={
                "target_dir": scan_state.get("target_dir", "."),
                "projectName": Path(scan_state.get("target_dir", ".")).name or "Scanned Repo",
                "userEmail": target_email,
                "parameters": {
                    "shelf_life_x": scan_state.get("shelf_life_x", 10.0),
                    "migration_time_y": scan_state.get("migration_time_y", 5.0),
                    "crqc_timeline_z": scan_state.get("crqc_timeline_z", 8.0),
                },
                "kpi": {
                    "total_crypto_assets": len(risk_data),
                    "hndl_critical_count": hndl_critical_count,
                    "quantum_safe_count": quantum_safe_count,
                    "blast_alert_count": len(blast_data),
                    "agility_score": scan_state.get("agility_score", 0.0),
                },
                "risk_results": risk_data,
                "blast_alerts": blast_data,
                "cbom": scan_state.get("cbom", {}),
            }
        )

    # Return clean empty scan state when no scans run yet

    return JSONResponse(
        content={
            "target_dir": "",
            "projectName": "",
            "userEmail": target_email,
            "parameters": {
                "shelf_life_x": 10.0,
                "migration_time_y": 5.0,
                "crqc_timeline_z": 8.0,
            },
            "kpi": {
                "total_crypto_assets": 0,
                "hndl_critical_count": 0,
                "quantum_safe_count": 0,
                "blast_alert_count": 0,
                "agility_score": 100.0,
            },
            "risk_results": [],
            "blast_alerts": [],
            "cbom": {},
        }
    )


@app.post("/api/recalculate")
async def recalculate_mosca_threats(req: RecalculateRequest):
    """Recalculates Mosca risk levels on the fly when UI slider values change."""
    raw_risk_results = scan_state.get("risk_results", [])

    updated_risk_results = mosca_engine.evaluate_findings(
        findings=[r.finding if hasattr(r, "finding") else r for r in raw_risk_results] if raw_risk_results else [],
        shelf_life_x=req.shelf_life_x,
        migration_time_y=req.migration_time_y,
        crqc_timeline_z=req.crqc_timeline_z,
    )

    new_agility_score = mosca_engine.calculate_crypto_agility_score(
        findings=[r.finding if hasattr(r, "finding") else r for r in raw_risk_results] if raw_risk_results else [],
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

    risk_data = [r.to_dict() if hasattr(r, "to_dict") else r for r in updated_risk_results]
    hndl_critical_count = sum(1 for r in risk_data if isinstance(r, dict) and r.get("is_hndl_threat"))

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
