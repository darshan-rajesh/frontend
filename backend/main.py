from fastapi import FastAPI
from fastapi.responses import HTMLResponse, FileResponse
from fastapi.staticfiles import StaticFiles
import uvicorn
import os
from routers import auth, students, assessment, ats

app = FastAPI()

# Setup paths for the compiled React frontend relative to this script
base_dir = os.path.dirname(os.path.abspath(__file__))
dist_dir = os.path.join(base_dir, "..", "frontend", "dist")
assets_dir = os.path.join(dist_dir, "assets")

# Include Routers
app.include_router(auth.router)
app.include_router(students.router)
app.include_router(assessment.router)
app.include_router(ats.router)

# Mount the static assets directory from the React build
if os.path.exists(assets_dir):
    app.mount("/assets", StaticFiles(directory=assets_dir), name="assets")

# Serve React SPA (Single Page Application)
@app.get("/", response_class=HTMLResponse)
async def read_root():
    return FileResponse(os.path.join(dist_dir, "index.html"))

@app.get("/login", response_class=HTMLResponse)
async def read_login():
    return FileResponse(os.path.join(dist_dir, "index.html"))

@app.get("/dashboard", response_class=HTMLResponse)
async def read_dashboard():
    return FileResponse(os.path.join(dist_dir, "index.html"))

@app.get("/assessment/setup", response_class=HTMLResponse)
async def read_assessment():
    return FileResponse(os.path.join(dist_dir, "index.html"))

@app.get("/request-demo", response_class=HTMLResponse)
async def read_request_demo():
    return FileResponse(os.path.join(dist_dir, "index.html"))

@app.get("/contact", response_class=HTMLResponse)
async def read_contact():
    return FileResponse(os.path.join(dist_dir, "index.html"))

@app.get("/profile", response_class=HTMLResponse)
async def read_profile():
    return FileResponse(os.path.join(dist_dir, "index.html"))

@app.get("/{full_path:path}", response_class=HTMLResponse)
async def catch_all(full_path: str):
    return FileResponse(os.path.join(dist_dir, "index.html"))

if __name__ == "__main__":
    print("Starting server on http://localhost:8000")
    uvicorn.run("main:app", host="127.0.0.1", port=8000, reload=True)
