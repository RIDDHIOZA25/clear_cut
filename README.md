# ClearCut - Your AI Co-Presenter

A modern web application that polishes your audio narration using AI-powered transcription, rewriting, and voice generation.

## Features

- 🎤 **Audio Upload**: Drag-and-drop support for .wav, .mp3, .m4a files
- 🎨 **Tone Customization**: Choose from Neutral, Confident, Energetic, or Calm tones
- ⏱️ **Length Control**: Set output to Original, 30s, 60s, or 90s
- 🎭 **Voice Cloning**: Option to keep your original voice
- 🌓 **Dark Mode**: Beautiful light/dark theme toggle
- 📱 **Responsive**: Works seamlessly on desktop and mobile

## Tech Stack

### Frontend
- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe development
- **TailwindCSS** - Utility-first CSS framework
- **React Hooks** - Modern state management

### Backend
- **FastAPI** - Python web framework
- **MoviePy** - Video/audio processing
- **ASR/LLM/TTS** - AI providers (currently placeholders)

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- Python 3.10+
- FFmpeg (for audio/video processing)

### Frontend Setup

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Backend Setup

1. Create and activate virtual environment:
```bash
python -m venv .venv
.\.venv\Scripts\Activate.ps1  # Windows PowerShell
```

2. Install dependencies:
```bash
pip install -r requirements.txt
```

3. Run the backend server:
```bash
python -m uvicorn backend.app.main:app --reload --port 8000
```

### Environment Variables

Create a `.env.local` file in the root directory:

```env
BACKEND_URL=http://127.0.0.1:8000
```

## Project Structure

```
clear_cut/
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Main page
├── components/            # React components
│   ├── Header.tsx         # Header with logo and dark mode
│   ├── UploadBox.tsx      # File upload component
│   ├── SettingsPanel.tsx  # Settings controls
│   ├── ProcessingState.tsx # Processing UI
│   └── ResultPlayer.tsx   # Audio player component
├── backend/              # Python backend
│   └── app/              # FastAPI application
└── public/               # Static assets
```

## API Endpoints

### Frontend API Routes

- `POST /api/polish` - Upload and start processing audio
- `GET /api/polish?jobId=<id>` - Get processing status

### Backend Endpoints

- `POST /upload` - Upload audio/video file
- `POST /process` - Start processing job
- `GET /status?job_id=<id>` - Get job status
- `GET /result?job_id=<id>` - Download processed file

## Development

### Build for Production

```bash
npm run build
npm start
```

### Linting

```bash
npm run lint
```

## License

MIT

