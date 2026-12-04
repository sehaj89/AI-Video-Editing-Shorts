# Brand kit: "Paper & Proof" editing profile

> **Status: APPROVED** (2026-12-04). This is the house style for every edit.
> Version 1.0 · 2026-12-04 · Visual preview: `brand-kit/preview/brand-kit-preview.png` (made from `preview.html`; grey shapes stand in for a person and a product)

One house style for vertical explainer Shorts. It blends the two references in `references/style-guide/`:
the **car explainer** (paper-background graphics, red spec labels, dense sound effects) and the **science
storyteller** (real footage, serif word-by-word captions, a soft music bed). The numbers below were
**measured** from those videos (see the appendix). Anything marked **NEW** isn't in either reference:
it's an original choice that makes the style our own.

---

## 1. The look in one paragraph

A calm, warm talking head intercut every 2–3 seconds with bright, paper-toned proof: product cutouts,
real footage and highlighted sources. The voice is never interrupted by dead air. Two type voices do
two jobs: a **serif** speaks (captions, titles) and a **condensed sans on red** states facts (specs, numbers).
Sound effects punctuate graphics; music is a quiet bed underneath.

---

## 2. Colour palette

| Role | Name | Hex | Notes |
|---|---|---|---|
| Graphics background | Paper | `#D3D1C9` | Main backdrop for cutouts and labels (car ref) |
| Letterbox background | Off-white | `#FCFCF7` | Behind landscape clips placed in the vertical frame (Arctic ref) |
| Source-card background | Beige | `#EBE7DD` | Behind article/paper screenshots (Arctic ref) |
| Fact label | Signal red | `#B61E0D` | Spec/number bars, red X, emphasis circle |
| Sticker outline | Bright red | `#CB2311` | 6 px outline around cutouts placed over the talking head |
| Secondary tag | Amber | `#E4A835` | Small pill for qualifiers ("in lower variant") |
| Title + active word | Soft yellow | `#FBF583` | Hook title; **NEW:** active caption word |
| Text on light | Ink | `#1D1D1B` | Body text on paper/beige |
| Text on dark | White | `#FFFFFF` | Captions, label text |
| Caption box | Smoke | `#000000` at 65% | Rounded box behind captions |
| Source highlight | Marker blue | `#3F6FCD` | Highlighting the key line in a screenshot (Arctic ref, sampled) |

**Rule:** red is only for facts. Yellow is only for the title and the active word. Nothing else is coloured.

---

## 3. Typography hierarchy

All sizes are for a 1080×1920 frame. Fonts are free (Google Fonts, SIL Open Font License) and stored in
`assets/fonts/paper-and-proof/`. If you choose your own brand fonts later, they replace these one-for-one.

| Level | Used for | Font | Size | Weight | Casing | Colour / treatment |
|---|---|---|---|---|---|---|
| H1 Hook title | Question title, first 3 s | **Source Serif 4** | 84 px, 2 lines max, line height 1.0 | SemiBold | Title Case, ends in "?" | `#FBF583`, soft shadow 0 4 12 at 45% black |
| H2 Big hook word | One giant word on paper (graphic hook) | **Bebas Neue** | 260–320 px | Regular (it's already bold) | ALL CAPS | `#B61E0D` on paper, letters animate in one at a time |
| Fact label | Specs, numbers, keywords | **Bebas Neue** | 72–96 px | Regular | ALL CAPS | White on a `#B61E0D` bar, padding 10 × 22 px, no rounding |
| Secondary tag | Qualifier under a label | **Inter** | 30 px | SemiBold | Sentence case | `#1D1D1B` on an `#E4A835` pill, radius 999 |
| Caption | Word-by-word speech | **Source Serif 4** | 54 px | Medium | Sentence case, punctuation kept | White on the smoke box |
| Ghost word | Huge faded word behind an object ("NA") | **Bebas Neue** | 420–520 px | Regular | ALL CAPS | `#B61E0D` at 30% opacity |
| Source credit | "Credits: …" | **Inter** | 22 px | Regular | Sentence case | `#1D1D1B` at 70%, top-left, 48 px from the edges |

---

## 4. Captions

| Setting | Value | Source |
|---|---|---|
| Words per caption | 1–3 (break on natural phrases; never split a number from its unit) | Arctic ref |
| On screen | Whole video, on talking head **and** B-roll | Arctic ref |
| Position | Centred; box centre at y = 1530 px (80% down); never above 1400 or below 1650 | Arctic ref (75–84%) |
| Box | Smoke `#000` 65%, radius 12 px, padding 8 × 20 px, only as wide as the words | Arctic ref |
| Timing | Appears on the first word's start, hard swap to the next group (no fade); minimum 0.25 s on screen | Arctic ref |
| **Active word** | The word being spoken turns **`#FBF583`**; the others stay white. 1-word captions are all yellow. | **NEW** |
| Keyword emphasis | Numbers, specs and named products don't get special caption styling. They also appear as a **fact label** higher in the frame. | Car ref |
| Safe zones | Keep labels and graphics out of y 1380–1680 (caption zone) and the bottom 220 px (platform UI) | NEW |

---

## 5. Pacing and cuts

| Setting | Value | Measured in references |
|---|---|---|
| Average shot | 2.5 s (aim for 2–3 s; never above 6 s without a zoom or graphic change) | 2.4 s / 2.7 s average, 21–24 cuts a minute |
| Pause removal | Any silence **longer than 0.30 s** is cut down to **0.10 s** | Longest pause left: 0.36 s / 0.50 s; 90% of pauses under 0.31 s |
| Breath handles | Keep 0.06 s before the first syllable and 0.08 s after the last | NEW (avoids clipped words) |
| Filler words | Cut "um", "uh", "matlab", repeated starts, false starts | Refs: none audible |
| Cut placement | Never cut mid-word; land the cut 0.1–0.25 s before the next word | Next word starts 0.11–0.25 s after a cut (median) |
| Visual change | Something changes every 2–3 s: cut, punch-in, graphic or B-roll | Both refs |

---

## 6. Zoom and camera movement

| Move | Value | Measured in references |
|---|---|---|
| **Keyword punch-in** | Hard cut to **1.15×** on a keyword or punchline, then back to 1.0× at the next cut. Never two punch-ins in a row. | Arctic ref: zoom-in cuts ~1.22×, zoom-back cuts ~0.71× |
| Slow push-in | Talking shots over 2 s drift **1.00× → 1.06×**, linear, over the shot | Arctic ref: digital push-ins 1.2–1.4× (toned down here so it feels calm) |
| Car-ref "zoom" | Not copied: it was the presenter leaning into the phone, not an edit | Verified: the background stays the same size |
| Max scale | 1.25× (record in 4K if possible so zooms stay sharp) | NEW |
| Centre | Zoom towards the eyes (upper third), not the frame centre | NEW |

---

## 7. Motion graphics

| Element | Spec |
|---|---|
| Cutouts on paper | Transparent PNGs, centred, stacked vertically, 1–3 at a time; soft shadow 0 18 30 at 25% black |
| Cutouts over the face | Chest height, 6 px `#CB2311` sticker outline, fact label underneath (car ref) |
| Pop-in | Scale 0 → 1.06 → 1.00 over 6 frames (0.2 s), ease-out; one item at a time, synced to the word |
| Fact label in | Slides 40 px from the left plus fade, 5 frames |
| Red X / dashed circle | Hand-drawn stroke, 10 px, `#B61E0D`, draws on over 8 frames |
| Ghost word | Fades to 30% behind the object over 10 frames |
| Letterboxed B-roll | Landscape clip scaled to full width, centred on `#FCFCF7`; caption stays at its normal spot |
| Source card | Screenshot as a white card (radius 6, shadow) on `#EBE7DD`; key sentence highlighted left-to-right in marker blue over 0.6 s |
| Split screen | B-roll top 45%, talking head bottom 55%, hard edge, no border |
| **Lower third (NEW)** | Neither reference uses lower thirds, so we use one only to introduce a **guest or a named source**: a beige card (`#EBE7DD`) at y 1180, name in Source Serif 4 SemiBold 44 px, role in Inter 26 px, slides in from the left in 8 frames, holds 2.5 s |
| Section transition | Motion-blur whip: 6 frames, horizontal |

Built as reusable Remotion components in `engines/remotion/src/brand/` (demo render: `brand-kit/preview/brand-kit-demo.mp4`). Fonts are in `assets/fonts/paper-and-proof/`.

---

## 8. Sound

| Layer | Spec | Measured in references |
|---|---|---|
| Voice | Final mix **-14 LUFS** integrated, true peak -1 dBTP; light compression, de-ess | Refs: voice -19 / -20 LUFS (we go louder for Shorts) |
| SFX density | **10–14 a minute**; one per graphic beat, never more than 2 at once | Car ref: 14/min; Arctic ref: none |
| Pop / click | On every cutout, label or tag appearing; **-12 dB** under the voice | Car ref: SFX median 9 dB under voice |
| Whoosh | On section-change whips; **-10 dB** | Car ref: 5 whooshes |
| Low boom / thud | Hook word and big reveals only (max 3 a video); **-6 dB** | Car ref: 7 booms |
| Scribble / snap | Red X and circles drawing on; **-12 dB** | Car ref |
| SFX timing | 1–2 frames **before** the visual; 40% of SFX sit on a cut | Car ref: 40% within 0.2 s of a cut |
| Music bed | Continuous, low-energy, no vocals; **22 dB under the voice** while talking | Arctic ref: 22 dB under voice, constant |
| **Ducking (NEW)** | Sidechain duck the bed another **4 dB** under speech (attack 150 ms, release 400 ms), so it breathes up between sentences | Arctic ref: no ducking (flat +1 dB) |
| Hook / ending | Bed starts at 0 s with the first word; fades out over the last 1 s before the subscribe screen | Both refs: no silent gaps |
| Sources | Epidemic Sound first (`assets/sfx/CATALOG.md`), Openverse fallback (`tools/openverse_audio.py`) | |

---

## 9. Colour grade and tone

| Shot type | Target | Measured in references |
|---|---|---|
| Talking head | Brightness L* ≈ 45; full contrast (blacks at 2–8, whites at 95–97, **don't clip windows**); saturation ≈ 33%; **warm**: b* +5 to +8, a touch of magenta-warm in skin (a* +3) | L* 43–44, blacks 0–8, whites 98, saturation 32–33%, b* +1.6 (car) / +8.5 (Arctic) |
| Graphics / B-roll | Bright and soft: L* ≈ 73, contrast lower (L* spread ≈ 15–24), saturation 10–20% | L* 73–74, saturation 9–21% |
| Overall tone | Natural daylight, warm skin, clean whites; no heavy LUT, no grain, no vignette | Both refs |

Starting FFmpeg grade for talking-head footage (tune on the first real clip):
`eq=contrast=1.06:saturation=1.05:gamma=0.98,colorbalance=rs=0.03:bs=-0.04:rm=0.02:bm=-0.03`

---

## 10. Structure

- **Hook (first 3–5 s), chosen per video:** A, a graphic with a giant red word on paper plus a boom; or B, the face with a yellow serif question title, then proof footage within 5 s.
- **Body:** face and proof alternate every 2–3 s; every fact gets a label, a cutout or a source card.
- **Outro:** 3 s subscribe screen (channel page + subscribe, like and bell pop-up). No spoken CTA, no intro bumper.

## 11. Don'ts

- No full-sentence subtitles, no ALL-CAPS captions, no emoji in captions.
- No colours outside the palette; red never decorates, it only states facts.
- No pauses over 0.30 s, no zoom over 1.25×, no more than 2 SFX at once.
- Don't reuse the reference creators' footage, graphics or music: only the style.

---

## Appendix: measurements

| Metric | Car explainer (Hindi, 1:46) | Science storyteller (English, 1:30) |
|---|---|---|
| Cuts | 38 (21.4/min), average shot 2.73 s | 36 (24.0/min), average shot 2.44 s |
| Pauses ≥0.10 s | 58, median 0.14 s, longest 0.36 s | 125, median 0.14 s, longest 0.50 s |
| Speaking rate | not measured (Whisper unreliable on Hindi) | 3.5 words/s |
| Voice loudness | -20.3 LUFS | -19.2 LUFS |
| Music / other audio | no music bed; SFX bursts, active 26% of the time | constant bed, 22 dB under voice, no ducking |
| SFX | 25 (14/min): 7 pops, 5 whooshes, 6 hits, 7 booms; median 9 dB under voice; 40% on cuts | none |
| Zoom | no digital zoom (presenter moves) | digital push-ins 1.2–1.4×; zoom-in cuts ~1.22× |
| Talking-head grade | L* 43, contrast 28, saturation 32%, b* +1.6 | L* 44, contrast 24, saturation 33%, b* +8.5 |
| Graphics grade | L* 73, saturation 9% | L* 74, saturation 21% |
| Caption highlight | no captions | none (all white) |

Method: cuts by FFmpeg scene detection; pauses by 20 ms loudness frames; music and SFX by splitting
voice from the rest with Demucs; zoom by face size before and after cuts and across shots (checked by
eye); colour by CIELAB statistics on 2 frames a second; colours sampled from frames.
