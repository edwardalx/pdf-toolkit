from __future__ import annotations

import subprocess
from pathlib import Path


def _run(command: list[str], timeout: int) -> subprocess.CompletedProcess[str]:
    try:
        return subprocess.run(command, capture_output=True, text=True, timeout=timeout, check=False)
    except FileNotFoundError as exc:
        raise FileNotFoundError("FFmpeg is not available on this server.") from exc
    except subprocess.TimeoutExpired as exc:
        raise TimeoutError("Audio conversion timed out.") from exc


def _tag(value: str, fallback: str) -> str:
    return " ".join(value.split())[:200] or fallback


def convert_to_mp3(source: Path, output: Path, title: str, artist: str, album: str) -> None:
    probe = _run(
        [
            "ffprobe",
            "-v", "error",
            "-select_streams", "a:0",
            "-show_entries", "stream=codec_type",
            "-of", "default=noprint_wrappers=1:nokey=1",
            str(source),
        ],
        timeout=30,
    )
    if probe.returncode != 0:
        detail = (probe.stderr or "FFmpeg could not read this media file.").strip()[-700:]
        raise ValueError(f"Could not inspect this media file: {detail}")
    if not probe.stdout.strip():
        raise ValueError("This file does not contain an audio stream.")

    result = _run(
        [
            "ffmpeg",
            "-nostdin",
            "-hide_banner",
            "-v", "error",
            "-i", str(source),
            "-map", "0:a:0",
            "-vn",
            "-codec:a", "libmp3lame",
            "-q:a", "2",
            "-metadata", f"title={_tag(title, source.stem)}",
            "-metadata", f"artist={_tag(artist, 'Unknown')}",
            "-metadata", f"album={_tag(album, 'Unknown')}",
            "-y", str(output),
        ],
        timeout=300,
    )
    if result.returncode != 0 or not output.is_file():
        detail = (result.stderr or "FFmpeg could not convert this media file.").strip()[-700:]
        raise ValueError(f"Audio conversion failed: {detail}")
