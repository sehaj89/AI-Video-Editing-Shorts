# AI Video Editing Workspace

This folder is my video editing workspace. Use this file to know where everything lives and how I like videos edited.

## Folder map

| Folder | What's in it | How to treat it |
|---|---|---|
| `raw-videos/` | Original, unedited footage | **Read-only.** Never modify, move or delete originals. |
| `references/` | Scripts, shot lists, briefs, edits to match | Follow closely for the relevant project. |
| `inspirations/` | Mood boards and styles I like | Loose creative guidance, not strict rules. |
| `brand-kit/` | Logos, colours, fonts, caption/title styles, brand guide | Every video must stay on-brand. Check here first. |
| `assets/music/` | Background music (Epidemic Sound + free Openverse tracks) | Log each track in `LICENSES.md`. |
| `assets/sfx/` | Sound effects (Epidemic Sound + free Openverse files) | Free files are logged in `CREDITS.md`. |
| `assets/images/` | Overlays, graphics, stills | |
| `assets/fonts/` | Font files | |
| `skills/` | Saved, repeatable editing workflows | Use a matching skill if one exists before improvising. |
| `.claude/skills/` | Claude skills: `watch` (learn an editing style from a video link or file), any `style-<name>` skills it creates, and the official Remotion (`remotion-*`) and Hyperframes skills | When I share a video to learn from, use `watch`. Its SFX search keywords are for Epidemic Sound first, then Openverse. |
| `engines/remotion/` | Remotion project (React motion graphics) | Render with `npm run render`, not bare `npx`. |
| `engines/hyperframes/` | Hyperframes project (HTML + GSAP motion graphics) | Render with `npm run render`. |
| `environment/` | `setup.sh` (installs everything at session start) and `README.md` (cloud environment settings) | Change installs here and commit. Read the README if a tool or site is blocked. |
| `tools/` | Toolkit: `README.md` (every tool, version, how to run it) and `openverse_audio.py` (free SFX/music) | Read `tools/README.md` before using a tool. |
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

**Approved editing profile: `brand-kit/brand-kit.md` ("Paper & Proof" v1.0). It is the source of truth for fonts, colours, captions, pacing, zoom, motion graphics, sound levels and colour grade. Where it is more specific than, or differs from, the lines below, the brand kit wins.** Reusable templates for it are in `engines/remotion/src/brand/`.

**Style references** (read both guides before editing any Short):
1. `references/style-guide/STYLE_GUIDE.md`: car explainer (`biturbo_mahindra-tuned_reference.mp4`). Source of the graphics look: paper background, cutouts, red labels.
2. `references/style-guide/STYLE_GUIDE_2_arctic.md`: science storyteller (`refreeze-arctic_reference.mp4`). Source of real B-roll, letterboxed clips, highlighted research screenshots, word-by-word captions.

Where the two differ, the lines below say what to do (decided: captions = both, hook = choose per video, outro = subscribe screen). If a line doesn't cover something, ask me.

- **Platforms & formats:** vertical Shorts/Reels, 1080x1920 (9:16), 30 fps, H.264 + AAC. Explainers of about 1–2 minutes.
- **Hook (choose per video):** suggest one in each project's `brief.md` and say why. Option A (style 1): first 3–5 s is a graphic, not my face: products on the paper background + one huge red keyword. Option B (style 2): open on my face saying the surprising claim, with a 2-line question title at the top in pale-yellow serif **#FBF583**, then real proof footage within 5 s.
- **Pacing:** tight jump cuts, no pauses or restarts (any silence over 0.30 s cut to 0.10 s); a visual change every 2–3 s. 1.15× punch-in on keywords, back to 1.0× at the next cut.
- **Look:** talking head in natural light; graphics on a flat paper background **#D3D1C9**.
- **Captions (both styles together):** word-by-word captions all the way through (style 2): 1–3 words at a time, white serif (Source Serif 4), sentence case, active word in yellow **#FBF583**, on a rounded semi-transparent dark box (~65% black), centred in the lower third (~75–84% down). **Plus** red labels for specs, numbers and keywords (style 1): white condensed bold caps on a red bar **#B61E0D**, secondary notes on a yellow pill. Keep labels clear of the caption zone (put them higher up).
- **B-roll & proof (from style 2):** real footage and drone shots; landscape clips letterboxed on off-white **#FCFCF7** instead of cropped; simple maps with an animated line; screenshots of sources (articles, papers, spec sheets) as a white card on beige **#EBE7DD** with the key line highlighted; small source credit top-left.
- **Graphics:** transparent-background cutouts, built up one at a time in sync with the voice; red X for "not this", dashed circle for emphasis, huge faded word behind an object.
- **Overlays:** product cutout + red label over my chest while I talk about it; split screen (B-roll top, me bottom) for longer sections about another product.
- **Transitions:** mostly hard cuts; motion-blur whip at section changes; small pop/whoosh SFX on graphics.
- **Audio:** voice first, final mix -14 LUFS (true peak -1 dBTP); music bed 22 dB under the voice, ducked 4 dB more while I talk; SFX levels in the brand kit.
- **Music & SFX source:** **Epidemic Sound first** (my subscription): use tracks and effects from `assets/music/` and `assets/sfx/`. If something is missing, search **Openverse** with `tools/openverse_audio.py` (commercial-use + editable licences only, CC0 preferred), and tell me which files came from there and any credit lines to put in the video description. For music, also give me a few Epidemic Sound search terms as an alternative. **Pick SFX from `assets/sfx/CATALOG.md`** (sound for each moment + levels) and mix them with `skills/add-sfx.md`.
- **Outro:** 3 s subscribe screen only (channel page + subscribe/like/bell pop-up); no spoken follow line. No intro bumper.
- **Thumbnails:** not set yet.

## Learned styles

_Style skills made by `watch` are listed here, one line each: name and when to use it._
