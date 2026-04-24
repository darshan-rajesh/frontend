from fastapi import APIRouter
from pydantic import BaseModel
import os
import json

router = APIRouter()

# Setup simple JSON database
BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
USERS_FILE = os.path.join(BASE_DIR, "users.json")

def get_users():
    if os.path.exists(USERS_FILE):
        with open(USERS_FILE, "r") as f:
            return json.load(f)
    dummy = {"test@example.com": "password123", "admin@example.com": "admin123"}
    with open(USERS_FILE, "w") as f:
        json.dump(dummy, f)
    return dummy

class LoginRequest(BaseModel):
    email: str
    password: str
    role: str = "student"

@router.post("/api/login")
async def process_login(req: LoginRequest):
    users = get_users()
    if req.email in users and users[req.email] == req.password:
        return {"success": True, "message": f"Login successful as {req.role}", "role": req.role}
    return {"success": False, "message": "Invalid email or password"}
