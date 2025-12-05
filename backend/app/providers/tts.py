import numpy as np
from typing import List, Dict, Any
from moviepy.audio.AudioClip import AudioArrayClip


def synthesize_speech(segments: List[Dict[str, Any]], output_wav_path: str) -> None:
    # Placeholder TTS: create a simple tone + silence pattern matching segment durations.
    # Replace with real TTS provider later.
    sr = 44100

    chunks = []
    for i, seg in enumerate(segments):
        duration = max(seg["end"] - seg["start"], 0.2)
        t = np.linspace(0, duration, int(sr * duration), endpoint=False)
        # Alternate between tone and silence per segment to simulate speech cadence
        if i % 2 == 0:
            freq = 440.0
            wave = 0.1 * np.sin(2 * np.pi * freq * t)
        else:
            wave = np.zeros_like(t)
        chunks.append(wave)

    if not chunks:
        chunks = [np.zeros(int(sr * 1.0))]

    audio = np.concatenate(chunks).astype(np.float32)
    clip = AudioArrayClip(audio.reshape((-1, 1)), fps=sr)
    clip.write_audiofile(output_wav_path)

