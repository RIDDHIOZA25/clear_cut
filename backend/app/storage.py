import os
from typing import Tuple

from fastapi import UploadFile


BASE_DIR = os.path.join(os.getcwd(), "backend", "storage", "jobs")


def ensure_job_dirs(job_id: str) -> str:
    # Create per-job directory structure
    job_dir = os.path.join(BASE_DIR, job_id)
    os.makedirs(job_dir, exist_ok=True)
    return job_dir


async def save_upload_file(file: UploadFile, destination_path: str) -> Tuple[str, int]:
    # Stream the uploaded file to disk
    size = 0
    with open(destination_path, "wb") as out:
        while True:
            chunk = await file.read(1024 * 1024)
            if not chunk:
                break
            out.write(chunk)
            size += len(chunk)
    await file.close()
    return destination_path, size

