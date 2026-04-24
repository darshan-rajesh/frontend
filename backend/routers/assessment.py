from fastapi import APIRouter, UploadFile, File, Form
from pydantic import BaseModel
import os

router = APIRouter()

@router.post("/api/assessment/submit")
async def submit_assessment_setup(
    jd_text: str = Form(...),
    cv_file: UploadFile = File(...)
):
    # For now, just simulate saving
    print(f"Received JD: {jd_text[:50]}...")
    print(f"Received CV: {cv_file.filename}")
    
    return {
        "success": True, 
        "message": "Assessment data received",
        "data": {
            "cv_name": cv_file.filename,
            "jd_length": len(jd_text)
        }
    }
