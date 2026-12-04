# AI Video Editing Workspace

This folder is my video editing workspace. Use this file to know where everything lives and how I like videos edited.

## Folder map

| Folder | What's in it | How to treat it |
|---|---|---|
| `raw-videos/` | Original, unedited footage | **Read-only.** Never modify, move or delete originals. |
| `references/` | Scripts, shot lists, briefs, edits to match | Follow closely for the relevant project. |
| `inspirations/` | Mood boards and styles I like | Loose creative guidance, not strict rules. |
| `brand-kit/` | Logos, colours, fonts, caption/title styles, brand guide | Every video must stay on-brand. Check here first. |
| `assets/music/` | Background music | Check licences before using. |
| `assets/sfx/` | Sound effects | |
| `assets/images/` | Overlays, graphics, stills | |
| `assets/fonts/` | Font files | |
| `skills/` | Saved, repeatable editing workflows | Use a matching skill if one exists before improvising. |
| `projects/` | One folder per video (`YYYY-MM-DD_short-name/`) | All working files, notes and temp renders go here. |
| `exports/` | Final renders only | Never overwrite; bump the version. |

## Workflow

1. **Start a project:** create `projects/YYYY-MM-DD_short-name/` with a `brief.md` (goal, audience, platform, target length, deadline). Ask me for anything missing.
2. **Gather inputs:** source clips from `raw-videos/`, guidance from `references/` and `inspirations/`, styling from `brand-kit/`, media from `assets/`.
3. **Check `skills/`** for an existing workflow that fits the task.
4. **Edit:** keep proxies, cut lists, subtitles and test renders in the project's `working/` folder. Log key decisions in `notes.md`.
5. **Export:** save finals to `exports/` as `YYYY-MM-DD_project-name_platform_vN.mp4`.
6. **Learn:** if a new workflow worked well, offer to save it as a skill in `skills/`. If I give feedback on style, offer to add it to "My editing style" below.

## Ground rules

- Never delete or overwrite files in `raw-videos/` or `exports/`.
- Ask before using music or assets whose licence is unclear.
- Show me a plan or short preview before a long render.
- Prefer non-destructive, repeatable steps (e.g. scripted ffmpeg commands saved in the project folder).

## My editing style

_Fill these in or tell Claude your preferences, and they'll be recorded here._

- **Platforms & formats:** e.g. YouTube 16:9 1080p/4K, Shorts/Reels/TikTok 9:16 1080x1920
- **Pacing:** e.g. fast cuts, remove silences and filler words ("um", "uh"), no dead air
- **Captions:** e.g. always on, burned in, word-by-word highlight, brand font, centred lower third
- **Music:** e.g. background at about -20 to -25 dB under voice, ducked when talking
- **Audio:** e.g. normalise voice to -14 LUFS (YouTube) / -16 LUFS, light noise reduction
- **Colour & look:** e.g. warm, high contrast, use brand colours for titles
- **Transitions & effects:** e.g. mostly hard cuts, subtle zooms, whoosh SFX on transitions
- **Intro/outro:** e.g. hook in the first 3 seconds, logo bumper at the end, CTA
- **Thumbnails:** e.g. bold 3-word text, face close-up, brand colours
