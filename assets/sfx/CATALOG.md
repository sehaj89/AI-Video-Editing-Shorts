# SFX catalog

From Epidemic Sound (my subscription), plus a few free Openverse files (marked `_openverse-*`, credits in `CREDITS.md`). Originals are kept as `*_epidemic.mp3`. Files with several sounds in them have been split into single sounds in `one-shots/` (WAV, 48 kHz, with tiny fades so they don't click).

Peak = loudest point of the file. Use it to judge how much to turn each sound down under the voice.

## What each sound is for (matched to `references/style-guide/STYLE_GUIDE.md`)

| Moment in my Shorts | First choice | Backup |
|---|---|---|
| Hook: big red word slams in (0–5 s) | `impacts/one-shots/thud-low_02.wav` | `impacts/boom_low-hit_epidemic.mp3` |
| Big reveal / key number ("202 PS") | `impacts/one-shots/boom-deep-dark_01.wav` | `boom-deep-dark_03.wav` |
| Section change (motion-blur whip) | `impacts/bass-drop_mid_epidemic.mp3` | `swipes/slide_plate-across-worktop_epidemic.mp3` |
| Car/engine cutout pops in | `pops/one-shots/pop_01.wav`–`pop_03.wav` (rotate so it doesn't sound repetitive) | `clicks/one-shots/click_01.wav`–`06` |
| Red spec label appears | `clicks/one-shots/click_01.wav`–`06` | `pops/one-shots/pop_04.wav` (softer) |
| Yellow tag / small secondary note | `clicks/one-shots/click-soft_01.wav`–`04` | |
| Red X drawn over something ("not this") | `clicks/one-shots/snap_01.wav`–`15` (crunchy break) | `swipes/one-shots/scrape_05.wav` |
| Dashed circle drawn around something | `swipes/one-shots/scrape_01.wav` | `scrape_06.wav` |
| Cutout slides in / split screen opens | `swipes/slide_plate-across-worktop_epidemic.mp3` | |
| Text typing on (keyword appearing letter by letter) | `typing/typewriter_vintage_long_epidemic.mp3` (trim to text length) | `typing/keyboard_apple_typing_epidemic.mp3` |
| "Heat" / tuning / turbo talk, under a graphic | `ambience/sizzle_frying-high-temp_epidemic.mp3` (very low, fade in/out) | |
| Punchline or subscribe screen | `cta/ding_microwave-finish_epidemic.mp3` | |

## Files

| File | Length | Loudness | Peak | Notes |
|---|---|---|---|---|
| `pops/pop_cartoon_various_epidemic.mp3` | 1.8 s | -20.7 LUFS | -3.0 dB | 4 pops → `pops/one-shots/pop_01`–`04` (04 is softer) |
| `clicks/click_tiny-mechanism_variations_epidemic.mp3` | 13.0 s | -34.3 | -3.6 | → `click_01`–`06` (sharp) and `click-soft_01`–`04` (very quiet, about -31 to -42 dB peak) |
| `clicks/snap_crispbread_crunchy_variations_epidemic.mp3` | 33.2 s | -30.0 | -3.2 | 15 snaps → `snap_01`–`15` (04 and 10 are softer) |
| `typing/typewriter_vintage_long_epidemic.mp3` | 31.5 s | -29.9 | -1.1 | continuous typing; trim to fit |
| `typing/keyboard_apple_typing_epidemic.mp3` | 6.7 s | -26.9 | -0.5 | continuous typing; quieter, modern |
| `impacts/boom_deep-dark_variations_epidemic.mp3` | 10.8 s | -23.0 | -11.7 | 4 booms → `boom-deep-dark_01`–`04` (~1.7 s each) |
| `impacts/thud_low-deep_variations_epidemic.mp3` | 5.4 s | -23.0 | -8.0 | 3 thuds → `thud-low_01`–`03` (~1 s each) |
| `impacts/boom_low-hit_epidemic.mp3` | 3.6 s | -23.0 | -11.2 | single boom with tail |
| `impacts/bass-drop_mid_epidemic.mp3` | 2.4 s | -22.8 | -11.2 | downward bass sweep |
| `swipes/slide_plate-across-worktop_epidemic.mp3` | 1.7 s | -13.7 | -3.1 | loud; turn it down a lot |
| `swipes/scrape_grating-cheese_variations_epidemic.mp3` | 18.9 s | -40.9 | -10.0 | mono; → `scrape_01`–`06` (0.5–4.8 s) |
| `ambience/sizzle_frying-high-temp_epidemic.mp3` | 24.6 s | -23.2 | -7.6 | continuous bed |
| `cta/ding_microwave-finish_epidemic.mp3` | 4.5 s | -19.6 | **0.0** | peaks at the max, so always turn it down |

## Mixing rules

- Voice is king: SFX should be felt, not heard over words. With the voice at about -16 LUFS:
  - pops / clicks / snaps: about -8 to -12 dB relative to the voice
  - impacts / booms: about -6 dB, and duck them if I'm talking over them
  - typing / sizzle beds: about -18 to -22 dB, with 0.2 s fades
- Put the sound **1–2 frames before** the graphic appears so it feels in sync.
- Rotate variations (pop_01, pop_02, pop_03…) instead of repeating one file.
- Don't stack more than 2 SFX on the same moment.

## Still missing (to download from Epidemic Sound)

- ~~Whoosh~~: now `whooshes/whoosh-swipe_openverse-freesound.mp3` (free, CC0, 0.5 s) from Openverse. An Epidemic Sound whoosh would still be welcome.
- **Short riser** to build up to a reveal
- **Car sounds:** turbo whistle, engine rev, blow-off valve, exhaust pops
- **Marker/pen scribble** for the red X and circles (crispbread snap and cheese grating stand in for now)
