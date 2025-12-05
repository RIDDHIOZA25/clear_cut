from typing import List, Dict, Any


def transcribe_with_timestamps(audio_path: str) -> List[Dict[str, Any]]:
    # Placeholder ASR: returns a few segments with fake timestamps.
    # Replace with real ASR (e.g., Whisper, Qwen-ASR) later.
    return [
        {"text": "Welcome to the demo.", "start": 0.0, "end": 3.0},
        {"text": "This feature improves productivity.", "start": 3.0, "end": 8.0},
        {"text": "Here are the key steps.", "start": 8.0, "end": 12.0},
    ]

