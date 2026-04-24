from fastapi import APIRouter, UploadFile, File
from pypdf import PdfReader
import io
import re

router = APIRouter()

# Simple keyword database for scoring
TECH_KEYWORDS = {
    "languages": ["python", "javascript", "java", "c++", "ruby", "go", "typescript", "rust", "swift"],
    "frontend": ["react", "vue", "angular", "html", "css", "tailwind", "next.js"],
    "backend": ["node.js", "django", "flask", "fastapi", "spring boot", "express"],
    "database": ["mongodb", "postgresql", "mysql", "redis", "firebase", "sql"],
    "tools": ["docker", "kubernetes", "git", "aws", "azure", "jenkins", "terraform", "github", "agile"]
}

@router.post("/api/ats/score")
async def score_resume(file: UploadFile = File(...)):
    if not file.filename.endswith(".pdf"):
        return {"success": False, "message": "Only PDF files are supported currently."}

    content = await file.read()
    pdf_reader = PdfReader(io.BytesIO(content))
    text = ""
    for page in pdf_reader.pages:
        text += page.extract_text() or ""

    text_lower = text.lower()
    
    found_keywords = []
    missing_keywords = []
    
    # Keyword scanning
    all_targets = [kw for category in TECH_KEYWORDS.values() for kw in category]
    for kw in all_targets:
        if re.search(r'\b' + re.escape(kw) + r'\b', text_lower):
            found_keywords.append(kw.capitalize())
        else:
            missing_keywords.append(kw.capitalize())

    # Basic scoring logic
    base_score = 40 # Formatting score
    keyword_score = (len(found_keywords) / 15) * 50 # Max 50 points for keywords
    total_score = min(95, int(base_score + keyword_score))

    # Generate feedback
    feedback = "Your resume has a clean structure. "
    if len(found_keywords) < 5:
        feedback += "Consider adding more technical keywords to pass the initial ATS filter."
    elif total_score > 80:
        feedback += "Excellent keyword density and professional layout."
    else:
        feedback += "Good effort. Try to include more cloud and DevOps tools to boost your score."

    return {
        "success": True,
        "score": total_score,
        "keywordsFound": found_keywords[:10],
        "keywordsMissing": missing_keywords[:5],
        "feedback": feedback,
        "text_preview": text[:200] + "..." if len(text) > 200 else text
    }
