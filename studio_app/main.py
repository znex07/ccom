"""
FastAPI Backend for CCOM Studio Web App
Provides:
- Endpoints to list reference files, extracted pages, and generated issues
- Endpoints to upload new PDF references and run automatic extraction
- Endpoints to trigger AI generation (Gemini or Local compositing)
- Annotations and feedback storage for Editor / Publisher review loops
- Static file serving for images, PDFs, and front-end interface
"""

import os
import shutil
import json
from pathlib import Path
from typing import Optional, List
from fastapi import FastAPI, UploadFile, File, Form, HTTPException
from fastapi.staticfiles import StaticFiles
from fastapi.responses import HTMLResponse, JSONResponse
from pydantic import BaseModel

from generator.image_pipeline import generate_comic_page
from generator.cover_compositor import compose_cover

BASE_DIR = Path(__file__).resolve().parent.parent
ISSUES_DIR = BASE_DIR / "issues" / "issue_16"
EXTRACTED_REF = BASE_DIR / "extracted_reference"
DOCS_DIR = BASE_DIR / "docs"
FEEDBACK_FILE = BASE_DIR / "docs" / "editorial_feedback.json"

app = FastAPI(title="CCOM AI Comic Studio", version="1.0.0")

# Ensure required static directories exist
EXTRACTED_REF.mkdir(parents=True, exist_ok=True)
(BASE_DIR / "issues").mkdir(parents=True, exist_ok=True)

# Static mounting
app.mount("/static", StaticFiles(directory=str(BASE_DIR / "studio_app" / "static")), name="static")
app.mount("/reference_files", StaticFiles(directory=str(EXTRACTED_REF)), name="ref_files")
app.mount("/issues_files", StaticFiles(directory=str(BASE_DIR / "issues")), name="issue_files")
app.mount("/issues", StaticFiles(directory=str(BASE_DIR / "issues")), name="issues")
app.mount("/landing", StaticFiles(directory=str(BASE_DIR / "landing"), html=True), name="landing")

class GenerateRequest(BaseModel):
    prompt: str
    mode: str = "auto" # "auto", "gemini", "local"
    target_type: str = "cover" # "cover", "panel"
    story: Optional[str] = "PASIG"
    issue_num: Optional[int] = 16
    reference_image: Optional[str] = None

class FeedbackItem(BaseModel):
    target: str # e.g. "cover", "pasig_page_1"
    author: str # "Publisher", "Editor-in-Chief"
    status: str # "Approved", "Changes Requested", "Pending"
    notes: str

@app.get("/", response_class=HTMLResponse)
def index():
    html_path = BASE_DIR / "studio_app" / "static" / "index.html"
    return HTMLResponse(content=html_path.read_text(encoding="utf-8"))

@app.get("/api/studio/status")
def studio_status():
    has_gemini = bool(os.environ.get("GEMINI_API_KEY") or os.environ.get("GOOGLE_API_KEY"))
    refs = [f.name for f in EXTRACTED_REF.glob("*.png")] + [f.name for f in EXTRACTED_REF.glob("*.jpg")]
    
    cover_files = []
    if (ISSUES_DIR / "cover").exists():
        cover_files = [f.name for f in (ISSUES_DIR / "cover").glob("*.*")]

    return {
        "status": "ready",
        "has_gemini_api_key": has_gemini,
        "default_mode": "gemini" if has_gemini else "local",
        "reference_count": len(refs),
        "issue_16_assets": cover_files
    }

@app.get("/api/references")
def list_references():
    files = []
    for f in sorted(EXTRACTED_REF.glob("*.png")):
        files.append({
            "name": f.name,
            "url": f"/reference_files/{f.name}",
            "size": f.stat().st_size
        })
    return {"references": files}

@app.post("/api/upload_pdf")
async def upload_pdf(file: UploadFile = File(...)):
    if not file.filename.endswith(".pdf"):
        raise HTTPException(status_code=400, detail="Only PDF files are supported.")
    
    dest_path = BASE_DIR / file.filename
    with open(dest_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    # Automatically extract first 5 pages for reference
    import subprocess
    cmd = ["pdftoppm", "-png", "-r", "150", "-f", "1", "-l", "5", str(dest_path), str(EXTRACTED_REF / "page")]
    subprocess.run(cmd, check=False)

    return {"message": f"Successfully uploaded and extracted reference: {file.filename}"}

@app.post("/api/generate")
def generate_asset(req: GenerateRequest):
    try:
        if req.target_type == "cover":
            raw_target = ISSUES_DIR / "cover" / "api_generated_art.jpg"
            generate_comic_page(
                prompt=req.prompt,
                output_path=str(raw_target),
                mode=req.mode,
                reference_image=req.reference_image,
                target_type="cover",
            )
            
            # Compose final cover with trade dress
            final_target = ISSUES_DIR / "cover" / "issue_16_final_cover.jpg"
            compose_cover(
                base_art_path=str(raw_target),
                output_path=str(final_target),
                issue_num=req.issue_num or 16,
                lead_story=req.story or "PASIG"
            )
            return {
                "success": True,
                "asset_url": "/issues_files/issue_16/cover/issue_16_final_cover.jpg",
                "mode_used": req.mode
            }
        else:
            panel_target = ISSUES_DIR / "panels" / "generated_panel.png"
            generate_comic_page(
                prompt=req.prompt,
                output_path=str(panel_target),
                mode=req.mode,
                reference_image=req.reference_image,
                target_type="panel",
            )
            return {
                "success": True,
                "asset_url": "/issues_files/issue_16/panels/generated_panel.png",
                "mode_used": req.mode
            }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/feedback")
def get_feedback():
    if not FEEDBACK_FILE.exists():
        return {"feedback": []}
    try:
        data = json.loads(FEEDBACK_FILE.read_text(encoding="utf-8"))
        return {"feedback": data}
    except Exception:
        return {"feedback": []}

@app.post("/api/feedback")
def save_feedback(item: FeedbackItem):
    feedback_list = []
    if FEEDBACK_FILE.exists():
        try:
            feedback_list = json.loads(FEEDBACK_FILE.read_text(encoding="utf-8"))
        except Exception:
            feedback_list = []
    
    feedback_list.append(item.model_dump())
    FEEDBACK_FILE.parent.mkdir(parents=True, exist_ok=True)
    FEEDBACK_FILE.write_text(json.dumps(feedback_list, indent=2), encoding="utf-8")
    return {"success": True, "total_records": len(feedback_list)}
