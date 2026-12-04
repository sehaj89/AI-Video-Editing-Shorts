# Toolkit

Everything installed for AI video editing, how to run it, and what it is for.
Run commands from the repo root unless stated.

| Tool | Version tested | What it's for | Test command |
|---|---|---|---|
| FFmpeg / FFprobe | 6.1.1 (with libass, freetype, x264, mp3lame) | Cutting, mixing, loudness, burning in captions, encoding | `ffmpeg -version` |
| yt-dlp | 2026.11.23 | Downloading videos to study or use as B-roll | `yt-dlp --version` |
| Whisper (openai-whisper) | latest, `base` model | Word-by-word transcripts and captions | see "Captions" below |
| Remotion | 4.0.548 | React-based motion graphics: labels, cutouts, captions, split screens | `cd engines/remotion && npm run render -- InstallTest out/test.mp4` |
| Hyperframes | 0.10.14 | HTML + GSAP motion graphics rendered to MP4 | `cd engines/hyperframes && npm run render -- -o out/test.mp4` |
| Openverse audio | API v1 | Searching and downloading free SFX (Freesound) and music (Jamendo) | `python3 tools/openverse_audio.py search "whoosh" --cc0` |
| whisper.cpp (Hyperframes extra) | built on first use | Fast transcripts and SRT captions inside Hyperframes | `cd engines/hyperframes && NODE_USE_ENV_PROXY=1 npx --yes hyperframes@0.10.14 transcribe clip.wav --engine whisper --model base.en --to srt -o clip.srt` |
| Kokoro (Hyperframes extra) | kokoro-onnx | Free local AI voiceover (54 voices, e.g. `am_michael`, `af_heart`) | `cd engines/hyperframes && NODE_USE_ENV_PROXY=1 npx --yes hyperframes@0.10.14 tts "Hello" --voice am_michael -o voice.wav` |
| MusicGen (Hyperframes extra) | facebook/musicgen-small | Free local AI background music from a text prompt (slow on CPU: ~45 s for 5 s of music) | used by the `media-use` skill; see `.claude/skills/media-use/audio/references/bgm.md` |

## Network note (cloud sessions)

Node tools in this environment only reach the internet when `NODE_USE_ENV_PROXY=1` is set.
The `npm run` scripts in `engines/remotion` and `engines/hyperframes` already set it. If you run
`npx remotion ...` or `npx hyperframes ...` directly, prefix it: `NODE_USE_ENV_PROXY=1 npx ...`.

The cloud environment **ai-video-editing-shorts** has full internet access and runs
`environment/setup.sh` at the start of each session (see `environment/README.md`).
YouTube is reachable but refuses downloads to cloud servers: upload the video file instead.

## Captions (Whisper + FFmpeg)

```bash
whisper clip.mp4 --model base --language en --word_timestamps True \
  --max_words_per_line 3 --output_format srt --output_dir projects/<project>/working
# JSON with per-word timings (for Remotion/Hyperframes captions):
whisper clip.mp4 --model base --language en --word_timestamps True --output_format json --output_dir projects/<project>/working
```

## Free audio (Openverse)

Use Epidemic Sound first (see `assets/sfx/CATALOG.md`). Use Openverse when a sound is missing.

```bash
python3 tools/openverse_audio.py search "whoosh" --kind sfx --cc0 --max-seconds 2
python3 tools/openverse_audio.py search "upbeat corporate" --kind music --max-seconds 180
python3 tools/openverse_audio.py get <id> --folder whooshes --name whoosh_fast
python3 tools/openverse_audio.py get <id> --kind music --name upbeat_corporate
```

- Only results that allow **commercial use and editing** are returned (CC0, CC BY, CC BY-SA, public domain).
- `--cc0` limits results to sounds that need no credit at all.
- Every download is logged with its credit line in `assets/sfx/CREDITS.md` or `assets/music/LICENSES.md`.
  For CC BY / BY-SA files, paste the credit line into the video description.
- Anonymous limits: 100 searches a minute, 1,000 a day.

## Agent skills (in `.claude/skills/`)

- `watch`: learn an editing style from a video file or link.
- `remotion-*`: official Remotion skills (best practices, captions, rendering, studio...).
- `hyperframes`, `hyperframes-cli`, `hyperframes-registry`, `media-use`, `reverse-any-video`, `style-sampling`: official Hyperframes skills.
  `reverse-any-video` and `style-sampling` say they need HyperFrames Pro.
