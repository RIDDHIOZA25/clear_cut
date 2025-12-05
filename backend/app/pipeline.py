import os
from typing import Dict, Any, List

from moviepy import VideoFileClip, AudioFileClip

from .providers.asr import transcribe_with_timestamps
from .providers.llm import clean_and_compress_script
from .providers.tts import synthesize_speech


def _update(job_store: Dict[str, Dict[str, Any]], job_id: str, **kwargs):
    job = job_store.get(job_id)
    if job:
        job.update(kwargs)


def run_processing_pipeline(job_id: str, job_store: Dict[str, Dict[str, Any]]):
    try:
        _update(job_store, job_id, status="processing", progress=5)

        job = job_store[job_id]
        input_path = job["paths"]["input"]
        target_seconds = job["target_seconds"]

        job_dir = os.path.dirname(input_path)
        audio_path = os.path.join(job_dir, "audio.wav")

        # Extract audio from video
        with VideoFileClip(input_path) as clip:
            clip.audio.write_audiofile(audio_path)

        _update(job_store, job_id, progress=20)

        # Run ASR to get transcript with timestamps (placeholder provider)
        transcript_segments = transcribe_with_timestamps(audio_path)

        _update(job_store, job_id, progress=35)

        # Clean and compress transcript using LLM (placeholder provider)
        cleaned_segments = clean_and_compress_script(transcript_segments, target_seconds)

        _update(job_store, job_id, progress=50)

        # Synthesize voice-over from cleaned script (placeholder provider)
        voiceover_path = os.path.join(job_dir, "voiceover.wav")
        synthesize_speech(cleaned_segments, voiceover_path)

        _update(job_store, job_id, progress=65)

        # Align segments and edit the video
        final_path = os.path.join(job_dir, "final.mp4")
        _render_final_video(input_path, cleaned_segments, voiceover_path, final_path, target_seconds)

        _update(job_store, job_id, progress=100, status="done", paths={**job.get("paths", {}), "final": final_path})
    except Exception as e:
        _update(job_store, job_id, status="error", error=str(e))


def _render_final_video(
    input_path: str,
    segments: List[Dict[str, Any]],
    voiceover_path: str,
    output_path: str,
    target_seconds: int,
):
    # Basic strategy: uniformly speed the entire video to target duration
    # and swap audio with synthesized voiceover. In future, per-segment edits.
    with VideoFileClip(input_path) as clip:
        original_duration = clip.duration
        speed_factor = max(original_duration / float(target_seconds), 0.1)

        # Change speed by remapping time using fl_time
        # t -> t * speed_factor speeds up the video
        sped_clip = clip.fl_time(lambda t: t * speed_factor).with_duration(original_duration / speed_factor)

        # Ensure final length is exactly target_seconds by trimming if needed
        trimmed = sped_clip.subclip(0, min(target_seconds, sped_clip.duration))

        # Set synthesized audio track
        voice = AudioFileClip(voiceover_path)
        # If voiceover is longer than video, trim audio; else it will fade out
        if voice.duration > trimmed.duration:
            voice = voice.subclip(0, trimmed.duration)
        final = trimmed.set_audio(voice)

        final.write_videofile(output_path, codec="libx264", audio_codec="aac")
