# Frontend Setup Guide

## Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```

3. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Make sure the backend is running

The frontend expects the backend to be running on `http://127.0.0.1:8000`.

Start the backend in a separate terminal:
```bash
cd backend
python -m uvicorn app.main:app --reload --port 8000
```

## Components Overview

- **Header**: Logo, tagline, and dark mode toggle
- **UploadBox**: Drag-and-drop file upload with preview
- **SettingsPanel**: Tone style, output length, and voice clone options
- **ProcessingState**: Animated loader with step-by-step progress
- **ResultPlayer**: Audio player with download and re-run options

## Customization

### Change Backend URL

Edit `app/api/polish/route.ts` and update the `BACKEND_URL` constant, or set it via environment variable:

```env
BACKEND_URL=http://your-backend-url:8000
```

### Styling

All styles use TailwindCSS. Modify `tailwind.config.js` to customize the theme.

## Troubleshooting

### CORS Errors
Make sure the backend CORS middleware allows `http://localhost:3000` (already configured in `backend/app/main.py`).

### File Upload Issues
- Check that file size is reasonable
- Ensure backend storage directory exists and is writable
- Verify file format is supported (.wav, .mp3, .m4a)

### Processing Not Starting
- Check browser console for errors
- Verify backend is running and accessible
- Check network tab for API call failures

