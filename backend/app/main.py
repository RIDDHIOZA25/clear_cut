import os
import uuid
from typing import Optional

from fastapi import FastAPI, UploadFile, File, Form, BackgroundTasks
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse, JSONResponse

from .storage import ensure_job_dirs, save_upload_file
from .pipeline import run_processing_pipeline


# Basic in-memory job store for hackathon use
JOBS = {}


app = FastAPI(title="Demo Fixer Backend")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.post("/upload")
async def upload_video(file: UploadFile = File(...)):
    # Create a new job id and storage directories
    job_id = str(uuid.uuid4())
    job_dir = ensure_job_dirs(job_id)

    # Persist uploaded file to disk
    input_path = os.path.join(job_dir, "input.mp4")
    await save_upload_file(file, input_path)

    # Initialize job state
    JOBS[job_id] = {
        "status": "uploaded",
        "progress": 0,
        "error": None,
        "paths": {"input": input_path},
        "target_seconds": None,
    }

    return {"job_id": job_id}


@app.post("/process")
async def process_job(
    background_tasks: BackgroundTasks,
    job_id: str = Form(...),
    target_seconds: int = Form(...),
):
    job = JOBS.get(job_id)
    if not job:
        return JSONResponse(status_code=404, content={"error": "job_not_found"})

    job["status"] = "queued"
    job["target_seconds"] = target_seconds

    # Run the pipeline asynchronously to keep the API responsive
    background_tasks.add_task(run_processing_pipeline, job_id, JOBS)

    return {"accepted": True, "job_id": job_id}


@app.get("/status")
async def status(job_id: str):
    job = JOBS.get(job_id)
    if not job:
        return JSONResponse(status_code=404, content={"error": "job_not_found"})
    return {"status": job["status"], "progress": job["progress"], "error": job["error"]}


@app.get("/result")
async def result(job_id: str):
    job = JOBS.get(job_id)
    if not job:
        return JSONResponse(status_code=404, content={"error": "job_not_found"})
    if job["status"] != "done":
        return JSONResponse(status_code=400, content={"error": "not_ready"})

    output_path: Optional[str] = job.get("paths", {}).get("final")
    if not output_path or not os.path.exists(output_path):
        return JSONResponse(status_code=404, content={"error": "file_missing"})

    return FileResponse(output_path, media_type="video/mp4", filename="demo_fixed.mp4")

