#!/usr/bin/env bash
# Session setup for the AI video editing workspace.
# The cloud environment's setup script runs this file from the repo, so any change
# committed here applies to every new session automatically.
# Run from anywhere: it finds the repo from its own location.
set -e
REPO="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

# 1. Python tools: yt-dlp (+ YouTube helper), Whisper, Kokoro voice, MusicGen music
pip install -q -U "yt-dlp[default]" openai-whisper kokoro-onnx soundfile transformers

# 2. Let yt-dlp use Node to solve YouTube's JavaScript checks
printf -- '--js-runtimes node\n' > /etc/yt-dlp.conf

# 3. Remotion packages (Hyperframes runs through npx and needs no install)
if [ -f "$REPO/engines/remotion/package-lock.json" ]; then
  (cd "$REPO/engines/remotion" && npm ci --no-audit --no-fund)
fi

echo "AI video editing setup done."
