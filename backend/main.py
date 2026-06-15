import os
from dotenv import load_dotenv
load_dotenv()

from fastapi import FastAPI, WebSocket, WebSocketDisconnect, Depends, Header, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from llm import get_response, clear_conversation
from websocket_manager import WebSocketManager
from auth import verify_clerk_token
import db

app = FastAPI(title="Savy Blender API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

manager = WebSocketManager()
ADDON_API_KEY = os.environ.get("ADDON_API_KEY", "")


@app.on_event("startup")
def _startup():
    db.init_db()
    print("DB initialized")


class ChatRequest(BaseModel):
    message: str
    execute_in_blender: bool = False


class AddonChatRequest(BaseModel):
    user_id: str
    message: str
    execute_in_blender: bool = False


def verify_addon_key(x_api_key: str = Header(default="")):
    if not ADDON_API_KEY:
        raise HTTPException(status_code=500, detail="Addon API key not configured")
    if x_api_key != ADDON_API_KEY:
        raise HTTPException(status_code=401, detail="Invalid addon API key")
    return True


@app.get("/")
def root():
    return {"status": "Savy is running", "model": "groq/llama-3.3-70b"}


# ============ WEB APP — Clerk protected + usage cap ============
@app.post("/chat")
async def chat(request: ChatRequest, user=Depends(verify_clerk_token)):
    user_id = user["sub"]

    gate = db.check_and_consume(user_id)
    if not gate["allowed"]:
        raise HTTPException(
            status_code=429,
            detail=f"Daily free limit reached ({gate['limit']}/day). Upgrade to Pro for unlimited generations.",
        )

    result = get_response(user_id, request.message)
    return {
        "success": result["success"],
        "response": result["response"],
        "code": result["code"],
        "has_code": result["has_code"],
        "usage": gate,  # used / limit / remaining / plan
    }


@app.post("/clear")
async def clear(user=Depends(verify_clerk_token)):
    clear_conversation(user["sub"])
    return {"success": True}


@app.get("/status")
async def status(user=Depends(verify_clerk_token)):
    """Dashboard reads plan + today's usage from here."""
    return db.get_status(user["sub"])


# ============ BLENDER ADDON — API-key protected ============
@app.post("/chat-addon")
async def chat_addon(request: AddonChatRequest, _=Depends(verify_addon_key)):
    result = get_response(f"addon:{request.user_id}", request.message)
    blender_executed = False
    if result["has_code"] and request.execute_in_blender:
        blender_executed = await manager.send_code_to_blender(request.user_id, result["code"])
    return {
        "success": result["success"],
        "response": result["response"],
        "code": result["code"],
        "has_code": result["has_code"],
        "blender_connected": manager.is_blender_connected(request.user_id),
        "blender_executed": blender_executed,
    }


@app.post("/clear-addon")
async def clear_addon(request: AddonChatRequest, _=Depends(verify_addon_key)):
    clear_conversation(f"addon:{request.user_id}")
    return {"success": True}


# ============ LEMON SQUEEZY WEBHOOK (built next) ============
# Placeholder — wired up in the payments step.
@app.post("/webhooks/lemon")
async def lemon_webhook(request: Request):
    # Verification + plan flip added in the Lemon Squeezy step.
    return {"received": True}


# ============ WebSocket for Blender addon ============
@app.websocket("/ws/blender/{user_id}")
async def blender_websocket(websocket: WebSocket, user_id: str):
    await manager.connect_blender(user_id, websocket)
    try:
        while True:
            data = await websocket.receive_json()
            print(f"Blender result from {user_id}: {data}")
    except WebSocketDisconnect:
        manager.disconnect_blender(user_id)