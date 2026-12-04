# AI Video Editing Workspace

This folder is my video editing workspace. Use this file to know where everything lives and how I like videos edited.

## Folder map

| Folder | What's in it | How to treat it |
|---|---|---|
| `raw-videos/` | Original, unedited footage | **Read-only.** Never modify, move or delete originals. |
| `references/` | Scripts, shot lists, briefs, edits to match | Follow closely for the relevant project. |
| `inspirations/` | Mood boards and styles I like | Loose creative guidance, not strict rules. |
| `brand-kit/` | Logos, colours, fonts, caption/title styles, brand guide | Every video must stay on-brand. Check here first. |
| `assets/music/` | Background music (from Epidemic Sound) | Log each track in `LICENSES.md`. |
| `assets/sfx/` | Sound effects (from Epidemic Sound) | |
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

**Style reference:** `references/style-guide/STYLE_GUIDE.md` (full breakdown) and `references/style-guide/biturbo_mahindra-tuned_reference.mp4`. Read the guide before editing any Short.

- **Platforms & formats:** vertical Shorts/Reels, 1080x1920 (9:16), 30 fps, H.264 + AAC. Explainers of about 1–2 minutes.
- **Hook:** first 3–5 s is a graphic, not my face: products on the paper background + one huge red keyword.
- **Pacing:** tight jump cuts, no pauses or restarts; a visual change every 2–3 s. Alternate normal and ~115% punch-in between jump cuts.
- **Look:** talking head in natural light; graphics on a flat paper background **#D3D1C9**.
- **Text:** no full subtitles. Keywords, specs and numbers only, white condensed bold caps on a red bar **#B61E0D**; secondary notes on a yellow pill.
- **Graphics:** transparent-background cutouts, built up one at a time in sync with the voice; red X for "not this", dashed circle for emphasis, huge faded word behind an object.
- **Overlays:** product cutout + red label over my chest while I talk about it; split screen (B-roll top, me bottom) for longer sections about another product.
- **Transitions:** mostly hard cuts; motion-blur whip at section changes; small pop/whoosh SFX on graphics.
- **Audio:** voice first, normalised to -14 to -16 LUFS; any music far below the voice.
- **Music & SFX source:** **Epidemic Sound only** (my subscription). Use tracks and effects from `assets/music/` and `assets/sfx/`; if what a video needs isn't there, give me a short list of what to search for on Epidemic Sound. Don't use music or SFX from other sources. **Pick SFX from `assets/sfx/CATALOG.md`** (sound for each moment + levels) and mix them with `skills/add-sfx.md`.
- **Outro:** 3 s subscribe CTA (channel page + subscribe/like/bell pop-up). No intro bumper.
- **Thumbnails:** not set yet.
