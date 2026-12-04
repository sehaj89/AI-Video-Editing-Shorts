# Notes: Virtus E25 Short

## Output

- **Final:** `exports/2026-12-04_virtus-e25_shorts_v2.mp4` (54.9 s, 1080×1920, 30 fps, H.264 + AAC, -14.0 LUFS, peak -1.4 dBFS)
- v1: same edit, but the hook showed an empty paper frame until 1.75 s. Kept per the "never overwrite exports" rule.

## Edit decisions

- **Language:** Hinglish captions in Roman script (creator's choice). Whisper large-v3 transcribed the Hindi; captions hand-romanised word by word in `working/captions.json`.
- **Cut:** 9 lines from the 4:31 source (`working/edl.json`, `working/timeline.json`). Pauses over 0.30 s cut to 0.10 s from audio levels, not Whisper timings. Four line endings were re-checked word by word after the first cut clipped them ("material compliant", "E20 compliant", "pumps", "interval").
- **Dropped:** the "das saal mein bhi koi dikkat…" line, because it wasn't clear whether it says "will" or "won't".
- **Hook:** Option A (graphic): Virtus on paper, giant red E25, "Material compliant".
- **Layout:** the source is a 1920×1080 close-up, so a 9:16 crop is very tight (face ~86% of width, 1.78× upscale). Used full-screen crops only for short beats (Kylaq, worry, punch-in) and the brand split screen (top graphics, bottom face at 0.98×, no upscale) for most of the video.
- **Colour:** **no grade**. The raw footage is used as filmed, at the creator's request (2026-12-04). This overrides brand kit section 9 for this video only.
- **Audio:** voice high-passed at 80 Hz, compressed 3:1, levelled to -16 LUFS; 38 SFX from the library; music bed 22 dB under the voice with 4 dB extra ducking while speaking (computed from the voice track); final loudnorm to -14 LUFS.
- **Music:** "Ambient Voyager" by Zeropage (Jamendo via Openverse, CC BY 3.0). No Epidemic Sound music in the library yet. Picked by measurement: no vocals (Demucs), steady loudness (4.1 LU), warm tone.
- **Checklist** on screen comes from the long video's description; it isn't spoken in the Short.

## Sources and facts

- Car images and footage are official: Škoda Storyboard (Kylaq) and volkswagen.co.in (current Virtus, not the facelift). See `media/CREDITS.md`.
- I could not find VW's E25 statement in a news search on 2026-12-04; the Short repeats it as said in the long video.

## Rebuild

1. `working/edl.json` → pieces → `working/aroll_cut.mov` → voice processing → `working/aroll.mp4` + `working/voice.wav` (copied into `render/`)
2. `cd engines/remotion && npm run render -- VirtusE25Short out/virtus-e25-short_nomusic.mp4`
3. Mix `working/music_bed.wav`, loudnorm -14 LUFS → `exports/`
