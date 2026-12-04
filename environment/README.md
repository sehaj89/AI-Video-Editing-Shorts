# Cloud environment for this repo

Claude Code cloud sessions for this repo should run on the environment **ai-video-editing-shorts**.

## What lives where

| Part | Where it is kept | How to change it |
|---|---|---|
| Install steps (Python tools, yt-dlp config, Remotion packages) | **This repo:** `environment/setup.sh` | Edit and commit. Every new session runs the latest version. |
| Network access | The environment's settings (not in git: git can't change it) | Ask Claude, or environment menu in the session title bar → Edit |

## The environment's settings

- **Network access:** Full / unrestricted. Needed because YouTube streams from changing `*.googlevideo.com` servers and Hugging Face models download from changing hosts.
- **Setup script** (stored on the environment; it just runs the repo's script):

  ```bash
  for f in */environment/setup.sh; do
    if [ -f "$f" ]; then bash "$f"; fi
  done
  ```

## Rebuilding the environment from scratch

If the environment is lost or you make a new one, set it up with the two settings above, or ask Claude:
"Create the cloud environment described in environment/README.md." If you want limited network
access instead of full, these are the hosts the tools need (YouTube will not work without the wildcard):

```
openaipublic.azureedge.net      Whisper models
remotion.media                  Remotion's renderer browser
api.openverse.org               free SFX / music search
freesound.org, cdn.freesound.org
prod-1.storage.jamendo.com
upload.wikimedia.org, ccmixter.org
huggingface.co + its download hosts   whisper.cpp, Kokoro, MusicGen models (several changing hosts)
youtube.com, www.youtube.com, m.youtube.com, i.ytimg.com, *.googlevideo.com   YouTube
```

## Known limits

- **YouTube** refuses downloads to cloud servers ("Sign in to confirm you're not a bot", HTTP 403),
  even with full network access and yt-dlp's JavaScript and PO-token helpers. Download the video
  yourself and upload the file instead. Instagram and TikTok may behave the same way.
- **whisper.cpp** (used by Hyperframes' `transcribe`) is built from source the first time it runs in
  a session: about 1 minute, then fast.
- **Node tools** need `NODE_USE_ENV_PROXY=1` (already in the `npm run` scripts).
