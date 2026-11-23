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
import hashlib
import secrets
from datetime import datetime, timezone
from pathlib import Path
from typing import Optional, List
from fastapi import FastAPI, UploadFile, File, Form, HTTPException, Header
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
MEMBERS_FILE = BASE_DIR / "docs" / "studio_members.json"
POSTS_FILE = BASE_DIR / "docs" / "studio_posts.json"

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


# ============================================================================
# Studio Club Auth & $0.99 Google Pay Membership Endpoints
# ============================================================================

class RegisterRequest(BaseModel):
    handle: str
    email: str
    password: str
    avatar: str = "cat"
    favorite_genre: str = "Cyber-Noir"


class LoginRequest(BaseModel):
    email: str
    password: str


class GooglePayRequest(BaseModel):
    email: str
    payment_token: str
    card_network: str = "VISA"
    card_last4: str = "4242"
    amount: str = "0.99"
    currency: str = "USD"


def _hash_password(password: str, salt: Optional[str] = None) -> tuple[str, str]:
    used_salt = salt or secrets.token_hex(16)
    digest = hashlib.sha256(f"{used_salt}:{password}".encode("utf-8")).hexdigest()
    return used_salt, digest


def _load_members() -> dict:
    if not MEMBERS_FILE.exists():
        salt, digest = _hash_password("island099")
        return {
            "mochi@kurokiiro.studio": {
                "handle": "mochi_reader",
                "email": "mochi@kurokiiro.studio",
                "salt": salt,
                "password_hash": digest,
                "avatar": "cat",
                "favorite_genre": "Cyber-Noir",
                "is_member": False,
                "member_since": None,
                "token": secrets.token_urlsafe(24),
            }
        }
    try:
        data = json.loads(MEMBERS_FILE.read_text(encoding="utf-8"))
        return data if isinstance(data, dict) else {}
    except Exception:
        return {}


def _save_members(members: dict) -> None:
    MEMBERS_FILE.parent.mkdir(parents=True, exist_ok=True)
    MEMBERS_FILE.write_text(json.dumps(members, indent=2), encoding="utf-8")


def _default_avatar_config() -> dict:
    return {
        "base": "cat",
        "eyes": "sparkle",
        "mouth": "happy",
        "accessory": "none",
        "bgColor": "#fef3c7",
        "bodyColor": "#f3d36b",
    }


def _sanitize_member(record: dict) -> dict:
    return {
        "handle": record.get("handle", "reader"),
        "email": record.get("email", ""),
        "avatar": record.get("avatar", "cat"),
        "avatar_config": record.get("avatar_config") or _default_avatar_config(),
        "favorite_genre": record.get("favorite_genre", "Cyber-Noir"),
        "auth_provider": record.get("auth_provider", "email"),
        "is_member": bool(record.get("is_member", False)),
        "member_since": record.get("member_since"),
        "payment_method": record.get("payment_method"),
        "card_network": record.get("card_network"),
        "card_last4": record.get("card_last4"),
        "receipt_id": record.get("receipt_id"),
        "following": record.get("following", []),
        "followers": record.get("followers", []),
        "anime_list_count": len(record.get("anime_list", [])),
        "token": record.get("token"),
    }


def _get_current_user(authorization: Optional[str]) -> tuple[dict, str, dict]:
    if not authorization or not authorization.lower().startswith("bearer "):
        raise HTTPException(status_code=401, detail="Authentication required.")
    token = authorization.split(" ", 1)[1].strip()
    members = _load_members()
    for email, record in members.items():
        if record.get("token") == token:
            return members, email, record
    raise HTTPException(status_code=401, detail="Invalid or expired session token.")


def _load_posts() -> list:
    if not POSTS_FILE.exists():
        return [
            {
                "id": "post_welcome_1",
                "author_email": "mochi@kurokiiro.studio",
                "author_handle": "mochi_reader",
                "author_avatar_config": _default_avatar_config(),
                "content": "Just finished Issue #15 of Pasig! That ending left me speechless. What is everyone watching tonight?",
                "mood": "excited",
                "anime_tag": "Pasig",
                "likes": [],
                "created_at": "2026-11-23T20:00:00+00:00",
            }
        ]
    try:
        data = json.loads(POSTS_FILE.read_text(encoding="utf-8"))
        return data if isinstance(data, list) else []
    except Exception:
        return []


def _save_posts(posts: list) -> None:
    POSTS_FILE.parent.mkdir(parents=True, exist_ok=True)
    POSTS_FILE.write_text(json.dumps(posts, indent=2), encoding="utf-8")


@app.post("/api/auth/register")
def register_member(req: RegisterRequest):
    email = req.email.strip().lower()
    handle = req.handle.strip()
    if len(handle) < 2:
        raise HTTPException(status_code=400, detail="Reader handle must be at least 2 characters.")
    if "@" not in email or "." not in email:
        raise HTTPException(status_code=400, detail="Please provide a valid email address.")
    if len(req.password) < 6:
        raise HTTPException(status_code=400, detail="Password must be at least 6 characters.")

    members = _load_members()
    if email in members:
        raise HTTPException(status_code=409, detail="An account with this email already exists. Try logging in!")

    salt, pw_hash = _hash_password(req.password)
    record = {
        "handle": handle,
        "email": email,
        "salt": salt,
        "password_hash": pw_hash,
        "avatar": req.avatar or "cat",
        "favorite_genre": req.favorite_genre or "Cyber-Noir",
        "is_member": False,
        "member_since": None,
        "token": secrets.token_urlsafe(24),
    }
    members[email] = record
    _save_members(members)
    return {"success": True, "user": _sanitize_member(record)}


@app.post("/api/auth/login")
def login_member(req: LoginRequest):
    email = req.email.strip().lower()
    members = _load_members()
    record = members.get(email)
    if not record:
        raise HTTPException(status_code=401, detail="Invalid email or password.")

    _, attempt_hash = _hash_password(req.password, record.get("salt"))
    if not secrets.compare_digest(attempt_hash, record.get("password_hash", "")):
        raise HTTPException(status_code=401, detail="Invalid email or password.")

    if not record.get("token"):
        record["token"] = secrets.token_urlsafe(24)
        _save_members(members)

    return {"success": True, "user": _sanitize_member(record)}


@app.get("/api/auth/me")
def get_member_me(email: Optional[str] = None, authorization: Optional[str] = Header(default=None)):
    members = _load_members()
    if email:
        record = members.get(email.strip().lower())
        if record:
            return {"user": _sanitize_member(record)}
    if authorization and authorization.lower().startswith("bearer "):
        token = authorization.split(" ", 1)[1].strip()
        for record in members.values():
            if record.get("token") == token:
                return {"user": _sanitize_member(record)}
    raise HTTPException(status_code=404, detail="Member session not found.")


@app.post("/api/membership/google-pay")
def activate_google_pay_membership(req: GooglePayRequest):
    if req.amount != "0.99":
        raise HTTPException(status_code=400, detail="Membership price must be 0.99 USD.")

    email = req.email.strip().lower()
    members = _load_members()
    record = members.get(email)
    if not record:
        record = {
            "handle": email.split("@")[0] or "reader",
            "email": email,
            "salt": "",
            "password_hash": "",
            "avatar": "cat",
            "favorite_genre": "Cyber-Noir",
            "token": secrets.token_urlsafe(24),
        }

    now_iso = datetime.now(timezone.utc).isoformat()
    receipt_id = f"GPAY-{secrets.token_hex(4).upper()}"
    record["is_member"] = True
    record["member_since"] = now_iso
    record["payment_method"] = "Google Pay"
    record["card_network"] = req.card_network
    record["card_last4"] = req.card_last4
    record["receipt_id"] = receipt_id
    record["last_payment_token"] = req.payment_token[:32]

    members[email] = record
    _save_members(members)
    return {
        "success": True,
        "receipt": {
            "receipt_id": receipt_id,
            "amount": req.amount,
            "currency": req.currency,
            "payment_method": "Google Pay",
            "card_network": req.card_network,
            "card_last4": req.card_last4,
            "timestamp": now_iso,
        },
        "user": _sanitize_member(record),
    }


# ============================================================================
# Social, Google Auth, Avatar, Anime List, Notepad & Feed Endpoints
# ============================================================================

class GoogleAuthRequest(BaseModel):
    id_token: Optional[str] = None
    demo_email: Optional[str] = None
    demo_name: Optional[str] = None


class AvatarConfigRequest(BaseModel):
    base: str = "cat"
    eyes: str = "sparkle"
    mouth: str = "happy"
    accessory: str = "none"
    bgColor: str = "#fef3c7"
    bodyColor: str = "#f3d36b"


class AnimeItemCreate(BaseModel):
    title: str
    status: str = "Watching"
    episodes_watched: int = 0
    total_episodes: int = 12
    score: int = 8


class AnimeItemUpdate(BaseModel):
    status: Optional[str] = None
    episodes_watched: Optional[int] = None
    total_episodes: Optional[int] = None
    score: Optional[int] = None


class NotepadUpdate(BaseModel):
    content: str


class StoryPostCreate(BaseModel):
    content: str
    mood: str = "happy"
    anime_tag: Optional[str] = None
    image_url: Optional[str] = None
    sticker: Optional[str] = None


class CommentCreate(BaseModel):
    content: str


class ProfileSettingsUpdate(BaseModel):
    handle: Optional[str] = None
    bio: Optional[str] = None
    favorite_genre: Optional[str] = None
    theme: Optional[str] = None


class ThemeUpdate(BaseModel):
    theme: str


@app.post("/api/auth/google")
def google_login(req: GoogleAuthRequest):
    google_client_id = os.getenv("GOOGLE_CLIENT_ID", "").strip()
    email = ""
    name = ""

    if req.id_token and google_client_id:
        import urllib.request
        import urllib.error
        try:
            url = f"https://oauth2.googleapis.com/tokeninfo?id_token={req.id_token}"
            with urllib.request.urlopen(url, timeout=5) as resp:
                info = json.loads(resp.read().decode("utf-8"))
            if info.get("aud") != google_client_id:
                raise HTTPException(status_code=401, detail="Google token audience mismatch.")
            email = (info.get("email") or "").strip().lower()
            name = (info.get("name") or email.split("@")[0]).strip()
        except HTTPException:
            raise
        except Exception as exc:
            raise HTTPException(status_code=401, detail=f"Invalid Google ID token: {exc}")
    else:
        email = (req.demo_email or "sora.tanaka@gmail.com").strip().lower()
        name = (req.demo_name or "sora_tanaka").strip()

    if "@" not in email:
        raise HTTPException(status_code=400, detail="Valid Google email is required.")

    members = _load_members()
    record = members.get(email)
    if not record:
        handle = name.lower().replace(" ", "_")[:24] or email.split("@")[0]
        record = {
            "handle": handle,
            "email": email,
            "salt": "",
            "password_hash": "",
            "avatar": "cat",
            "avatar_config": _default_avatar_config(),
            "favorite_genre": "Cozy Slice-of-Life",
            "auth_provider": "google",
            "is_member": False,
            "member_since": None,
            "following": [],
            "followers": [],
            "anime_list": [],
            "notepad": "",
            "token": secrets.token_urlsafe(24),
        }
        members[email] = record
    else:
        record["auth_provider"] = "google"
        if not record.get("token"):
            record["token"] = secrets.token_urlsafe(24)

    _save_members(members)
    return {"success": True, "user": _sanitize_member(record)}


@app.put("/api/profile/avatar")
def update_avatar(req: AvatarConfigRequest, authorization: Optional[str] = Header(default=None)):
    members, email, record = _get_current_user(authorization)
    config = req.model_dump()
    record["avatar_config"] = config
    record["avatar"] = config["base"]
    members[email] = record
    _save_members(members)

    # Also refresh avatar snapshot on user's posts
    posts = _load_posts()
    changed = False
    for post in posts:
        if post.get("author_email") == email:
            post["author_avatar_config"] = config
            changed = True
    if changed:
        _save_posts(posts)

    return {"success": True, "user": _sanitize_member(record)}


@app.get("/api/anime-list")
def get_anime_list(authorization: Optional[str] = Header(default=None)):
    _, _, record = _get_current_user(authorization)
    return {"items": record.get("anime_list", [])}


@app.post("/api/anime-list")
def add_anime_item(req: AnimeItemCreate, authorization: Optional[str] = Header(default=None)):
    title = req.title.strip()
    if not title:
        raise HTTPException(status_code=400, detail="Anime title is required.")
    members, email, record = _get_current_user(authorization)
    items = record.setdefault("anime_list", [])
    item = {
        "id": f"anime_{secrets.token_hex(4)}",
        "title": title,
        "status": req.status,
        "episodes_watched": max(0, req.episodes_watched),
        "total_episodes": max(1, req.total_episodes),
        "score": min(10, max(1, req.score)),
        "updated_at": datetime.now(timezone.utc).isoformat(),
    }
    items.insert(0, item)
    members[email] = record
    _save_members(members)
    return {"success": True, "item": item}


@app.patch("/api/anime-list/{item_id}")
def update_anime_item(item_id: str, req: AnimeItemUpdate, authorization: Optional[str] = Header(default=None)):
    members, email, record = _get_current_user(authorization)
    items = record.get("anime_list", [])
    for item in items:
        if item.get("id") == item_id:
            if req.status is not None:
                item["status"] = req.status
            if req.episodes_watched is not None:
                item["episodes_watched"] = max(0, req.episodes_watched)
            if req.total_episodes is not None:
                item["total_episodes"] = max(1, req.total_episodes)
            if req.score is not None:
                item["score"] = min(10, max(1, req.score))
            item["updated_at"] = datetime.now(timezone.utc).isoformat()
            members[email] = record
            _save_members(members)
            return {"success": True, "item": item}
    raise HTTPException(status_code=404, detail="Anime item not found.")


@app.delete("/api/anime-list/{item_id}")
def delete_anime_item(item_id: str, authorization: Optional[str] = Header(default=None)):
    members, email, record = _get_current_user(authorization)
    items = record.get("anime_list", [])
    new_items = [i for i in items if i.get("id") != item_id]
    if len(new_items) == len(items):
        raise HTTPException(status_code=404, detail="Anime item not found.")
    record["anime_list"] = new_items
    members[email] = record
    _save_members(members)
    return {"success": True}


@app.get("/api/notepad")
def get_notepad(authorization: Optional[str] = Header(default=None)):
    _, _, record = _get_current_user(authorization)
    return {"content": record.get("notepad", "")}


@app.put("/api/notepad")
def save_notepad(req: NotepadUpdate, authorization: Optional[str] = Header(default=None)):
    members, email, record = _get_current_user(authorization)
    record["notepad"] = req.content
    members[email] = record
    _save_members(members)
    return {"success": True, "content": record["notepad"]}


@app.get("/api/posts")
def list_posts(filter: str = "all", authorization: Optional[str] = Header(default=None)):
    posts = _load_posts()
    if filter == "following":
        _, email, record = _get_current_user(authorization)
        following = set(record.get("following", [])) | {email}
        posts = [p for p in posts if p.get("author_email") in following]
    elif filter == "bookmarks":
        _, email, _ = _get_current_user(authorization)
        posts = [p for p in posts if email in p.get("bookmarks", [])]
    return {"posts": posts}


@app.post("/api/posts")
def create_post(req: StoryPostCreate, authorization: Optional[str] = Header(default=None)):
    content = req.content.strip()
    if not content:
        raise HTTPException(status_code=400, detail="Post content cannot be empty.")
    _, email, record = _get_current_user(authorization)
    posts = _load_posts()
    post = {
        "id": f"post_{secrets.token_hex(5)}",
        "author_email": email,
        "author_handle": record.get("handle", "reader"),
        "author_avatar_config": record.get("avatar_config") or _default_avatar_config(),
        "content": content[:500],
        "mood": req.mood or "happy",
        "anime_tag": (req.anime_tag or "").strip() or None,
        "image_url": (req.image_url or "").strip() or None,
        "sticker": (req.sticker or "").strip() or None,
        "likes": [],
        "bookmarks": [],
        "comments": [],
        "created_at": datetime.now(timezone.utc).isoformat(),
    }
    posts.insert(0, post)
    _save_posts(posts)
    return {"success": True, "post": post}


@app.post("/api/posts/{post_id}/like")
def toggle_like_post(post_id: str, authorization: Optional[str] = Header(default=None)):
    _, email, _ = _get_current_user(authorization)
    posts = _load_posts()
    for post in posts:
        if post.get("id") == post_id:
            likes = post.setdefault("likes", [])
            if email in likes:
                likes.remove(email)
                liked = False
            else:
                likes.append(email)
                liked = True
            _save_posts(posts)
            return {"success": True, "liked": liked, "likes_count": len(likes)}
    raise HTTPException(status_code=404, detail="Post not found.")


@app.get("/api/users/search")
def search_users(q: str = "", authorization: Optional[str] = Header(default=None)):
    members = _load_members()
    current_email = None
    current_following = set()
    if authorization and authorization.lower().startswith("bearer "):
        token = authorization.split(" ", 1)[1].strip()
        for em, rec in members.items():
            if rec.get("token") == token:
                current_email = em
                current_following = set(rec.get("following", []))
                break

    query = q.strip().lower()
    results = []
    for em, rec in members.items():
        if em == current_email:
            continue
        handle = rec.get("handle", "")
        if query and query not in handle.lower() and query not in em.lower():
            continue
        results.append({
            "handle": handle,
            "email": em,
            "avatar_config": rec.get("avatar_config") or _default_avatar_config(),
            "favorite_genre": rec.get("favorite_genre", "Cyber-Noir"),
            "followers_count": len(rec.get("followers", [])),
            "anime_list_count": len(rec.get("anime_list", [])),
            "is_following": em in current_following,
        })
    return {"users": results[:20]}


@app.post("/api/users/{handle}/follow")
def toggle_follow_user(handle: str, authorization: Optional[str] = Header(default=None)):
    members, current_email, current_rec = _get_current_user(authorization)
    target_email = None
    target_rec = None
    for em, rec in members.items():
        if rec.get("handle", "").lower() == handle.lower():
            target_email = em
            target_rec = rec
            break

    if not target_rec or target_email is None:
        raise HTTPException(status_code=404, detail="User not found.")
    if target_email == current_email:
        raise HTTPException(status_code=400, detail="You cannot follow yourself.")

    following = current_rec.setdefault("following", [])
    followers = target_rec.setdefault("followers", [])

    if target_email in following:
        following.remove(target_email)
        if current_email in followers:
            followers.remove(current_email)
        is_following = False
    else:
        following.append(target_email)
        if current_email not in followers:
            followers.append(current_email)
        is_following = True

    members[current_email] = current_rec
    members[target_email] = target_rec
    _save_members(members)
    return {
        "success": True,
        "is_following": is_following,
        "followers_count": len(followers),
    }


def _push_notification(members: dict, target_email: str, notif: dict):
    target = members.get(target_email)
    if not target:
        return
    notifs = target.setdefault("notifications", [])
    notifs.insert(0, {
        "id": f"notif_{secrets.token_hex(4)}",
        "read": False,
        "created_at": datetime.now(timezone.utc).isoformat(),
        **notif,
    })
    target["notifications"] = notifs[:50]


@app.get("/api/posts/{post_id}/comments")
def list_post_comments(post_id: str):
    posts = _load_posts()
    for post in posts:
        if post.get("id") == post_id:
            return {"comments": post.get("comments", [])}
    raise HTTPException(status_code=404, detail="Post not found.")


@app.post("/api/posts/{post_id}/comments")
def add_post_comment(post_id: str, req: CommentCreate, authorization: Optional[str] = Header(default=None)):
    content = req.content.strip()
    if not content:
        raise HTTPException(status_code=400, detail="Comment cannot be empty.")
    members, email, record = _get_current_user(authorization)
    posts = _load_posts()
    for post in posts:
        if post.get("id") == post_id:
            comment = {
                "id": f"cmt_{secrets.token_hex(4)}",
                "author_email": email,
                "author_handle": record.get("handle", "reader"),
                "content": content[:300],
                "created_at": datetime.now(timezone.utc).isoformat(),
            }
            post.setdefault("comments", []).append(comment)
            _save_posts(posts)
            if post.get("author_email") != email:
                _push_notification(members, post.get("author_email", ""), {
                    "type": "comment",
                    "from_handle": record.get("handle", "reader"),
                    "message": f"@{record.get('handle', 'reader')} commented: {content[:60]}",
                    "post_id": post_id,
                })
                _save_members(members)
            return {"success": True, "comment": comment, "comments_count": len(post["comments"])}
    raise HTTPException(status_code=404, detail="Post not found.")


@app.post("/api/posts/{post_id}/bookmark")
def toggle_bookmark_post(post_id: str, authorization: Optional[str] = Header(default=None)):
    _, email, _ = _get_current_user(authorization)
    posts = _load_posts()
    for post in posts:
        if post.get("id") == post_id:
            bookmarks = post.setdefault("bookmarks", [])
            if email in bookmarks:
                bookmarks.remove(email)
                bookmarked = False
            else:
                bookmarks.append(email)
                bookmarked = True
            _save_posts(posts)
            return {"success": True, "bookmarked": bookmarked, "bookmarks_count": len(bookmarks)}
    raise HTTPException(status_code=404, detail="Post not found.")


@app.get("/api/notifications")
def get_notifications(authorization: Optional[str] = Header(default=None)):
    _, _, record = _get_current_user(authorization)
    notifs = record.get("notifications", [])
    unread = sum(1 for n in notifs if not n.get("read"))
    return {"notifications": notifs, "unread_count": unread}


@app.post("/api/notifications/read")
def mark_notifications_read(authorization: Optional[str] = Header(default=None)):
    members, _, record = _get_current_user(authorization)
    for n in record.get("notifications", []):
        n["read"] = True
    _save_members(members)
    return {"success": True}


@app.get("/api/users/{handle}/profile")
def get_user_profile(handle: str, authorization: Optional[str] = Header(default=None)):
    members = _load_members()
    current_following = set()
    if authorization and authorization.lower().startswith("bearer "):
        token = authorization.split(" ", 1)[1].strip()
        for rec in members.values():
            if rec.get("token") == token:
                current_following = set(rec.get("following", []))
                break

    for em, rec in members.items():
        if rec.get("handle", "").lower() == handle.lower():
            posts = [p for p in _load_posts() if p.get("author_email") == em]
            return {
                "profile": {
                    "handle": rec.get("handle"),
                    "bio": rec.get("bio", "KuroKiiro Island reader & anime fan ✨"),
                    "favorite_genre": rec.get("favorite_genre", "Cyber-Noir"),
                    "avatar_config": rec.get("avatar_config") or _default_avatar_config(),
                    "followers_count": len(rec.get("followers", [])),
                    "following_count": len(rec.get("following", [])),
                    "posts_count": len(posts),
                    "is_following": em in current_following,
                    "recent_posts": posts[:5],
                }
            }
    raise HTTPException(status_code=404, detail="User not found.")


@app.put("/api/profile/settings")
def update_profile_settings(req: ProfileSettingsUpdate, authorization: Optional[str] = Header(default=None)):
    members, email, record = _get_current_user(authorization)
    if req.handle is not None and req.handle.strip():
        record["handle"] = req.handle.strip()[:24]
    if req.bio is not None:
        record["bio"] = req.bio.strip()[:200]
    if req.favorite_genre is not None:
        record["favorite_genre"] = req.favorite_genre.strip()
    if req.theme is not None:
        record["theme"] = req.theme.strip()
    _save_members(members)
    return {"success": True, "user": _sanitize_user(email, record)}


@app.put("/api/profile/theme")
def update_profile_theme(req: ThemeUpdate, authorization: Optional[str] = Header(default=None)):
    members, _, record = _get_current_user(authorization)
    record["theme"] = req.theme.strip()
    _save_members(members)
    return {"success": True, "theme": record["theme"]}


@app.post("/api/upload_image")
async def upload_post_image(file: UploadFile = File(...), authorization: Optional[str] = Header(default=None)):
    _get_current_user(authorization)
    uploads_dir = BASE_DIR / "landing" / "assets" / "uploads"
    uploads_dir.mkdir(parents=True, exist_ok=True)
    ext = Path(file.filename or "image.png").suffix.lower() or ".png"
    if ext not in {".png", ".jpg", ".jpeg", ".gif", ".webp"}:
        raise HTTPException(status_code=400, detail="Unsupported image format.")
    filename = f"post_{secrets.token_hex(6)}{ext}"
    dest = uploads_dir / filename
    content = await file.read()
    dest.write_bytes(content)
    return {"success": True, "image_url": f"/landing/assets/uploads/{filename}"}
