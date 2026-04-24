from fastapi import APIRouter
from pydantic import BaseModel
import os
import json

router = APIRouter()

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
STUDENTS_FILE = os.path.join(BASE_DIR, "students.json")

def get_students():
    if os.path.exists(STUDENTS_FILE):
        with open(STUDENTS_FILE, "r") as f:
            return json.load(f)
    dummy = [
        {"name": "Aarav Sharma", "credits": "8/10", "score": "92%", "interviews": 4, "email": "aarav@ex.com"},
        {"name": "Priya Patel", "credits": "4/10", "score": "88%", "interviews": 6, "email": "priya@ex.com"},
    ]
    with open(STUDENTS_FILE, "w") as f:
        json.dump(dummy, f)
    return dummy

@router.get("/api/students")
async def fetch_students():
    return get_students()

class EnrollRequest(BaseModel):
    name: str
    email: str
    credits: str = "5/10"

@router.post("/api/students/enroll")
async def enroll_student(req: EnrollRequest):
    students = get_students()
    new_student = {
        "name": req.name,
        "email": req.email,
        "credits": req.credits,
        "score": "0%",
        "interviews": 0
    }
    students.append(new_student)
    with open(STUDENTS_FILE, "w") as f:
        json.dump(students, f)
    return {"success": True, "message": "Student enrolled successfully"}
