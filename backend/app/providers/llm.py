from typing import List, Dict, Any


def clean_and_compress_script(segments: List[Dict[str, Any]], target_seconds: int) -> List[Dict[str, Any]]:
    # Placeholder LLM cleanup/compression: concatenate and uniformly re-time to target duration.
    # Replace with real LLM call (Anthropic/Qwen/etc.) later.
    full_text = ". ".join(s["text"] for s in segments)

    # Naive re-timing: split into sentences and distribute durations
    sentences = [t.strip() for t in full_text.split(".") if t.strip()]
    if not sentences:
        sentences = [full_text]

    per_segment = target_seconds / max(len(sentences), 1)
    cleaned = []
    acc = 0.0
    for s in sentences:
        start = acc
        end = min(acc + per_segment, float(target_seconds))
        cleaned.append({"text": s, "start": start, "end": end})
        acc = end
        if acc >= target_seconds:
            break
    return cleaned

