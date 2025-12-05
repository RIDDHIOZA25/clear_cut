# Setup and Run Commands

## 1. Create Virtual Environment (if not already created)
```bash
python -m venv .venv
```

## 2. Activate Virtual Environment

**Windows (PowerShell):**
```powershell
.\.venv\Scripts\Activate.ps1
```

**Windows (Command Prompt):**
```cmd
.\.venv\Scripts\activate.bat
```

**Linux/Mac:**
```bash
source .venv/bin/activate
```

## 3. Install Dependencies
```bash
pip install fastapi "uvicorn[standard]" moviepy numpy
```

## 4. Run the Server
```bash
python -m uvicorn backend.app.main:app --reload --port 8000
```

The server will be available at: **http://127.0.0.1:8000**

## 5. API Endpoints

- **POST** `/upload` - Upload a video file
- **POST** `/process` - Process a video (requires `job_id` and `target_seconds`)
- **GET** `/status?job_id=<job_id>` - Check processing status
- **GET** `/result?job_id=<job_id>` - Download processed video

## 6. API Documentation

Once the server is running, visit:
- **Swagger UI**: http://127.0.0.1:8000/docs
- **ReDoc**: http://127.0.0.1:8000/redoc

