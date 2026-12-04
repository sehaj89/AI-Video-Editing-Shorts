# Notes: Kylaq build-quality Short

## Output

- **Final:** `exports/2026-12-04_kylaq-build-quality_shorts_v1.mp4` (55.9 s, 1080×1920, 30 fps, -14.0 LUFS, peak -1.5 dBFS)

## Running order (non-sequential; source time → line)

| Source | Line |
|---|---|
| 10:16 | "This car is scoring 10 out of 10, no doubt about it" (hook) |
| 9:57 | "Skoda and Volkswagen apne panel gaps bahut dhyaan se… bahut patli hain" |
| 1:52 | "Bharat NCAP mein 5 out of 5 star… body shell integrity top notch" |
| 5:03 / 5:08 | "Loha bahut solid hai… darwaza khologe aur band karoge" |
| 6:29 | real door slam (sound and picture) |
| 5:28 | "Jo door hinges hain, they are really thick" |
| 6:15–6:24 | "Boot khologe" → real boot slam → "you hear that sound, it's really solid" |
| 9:29 / 9:35 | "This is a laser cut roof… jo ki Audi, BMW, Mercedes banayengi" |
| 10:27 | "Company claim karti hai… no corrosion or rusting whatsoever" |
| 21:42 | "Skoda and Volkswagen will give you top notch quality, top notch car" |

Left out on purpose (negatives in the review): rear drum brakes, no 360° camera or sensors, no bonnet insulation or
engine underguard, hard plastics, interior scratch, voice assistant.

## Edit decisions

- **Transcription:** Whisper large-v3-turbo on the full 24 min (fast; Roman Hinglish in the first half, but it drifted
  to Devanagari and then English translation after ~16 min), then large-v3 on each chosen window for exact timings.
  Captions hand-romanised from the large-v3 words.
- **Cuts:** pauses over 0.30 s removed; every edge checked by re-transcribing the cut and fixed where a word was
  clipped ("banayengi", "whatsoever") or a fragment leaked in ("dekhe", "company that", "to hai").
- **Crop:** 9:16 slices of the 4K source (1215×2160 → 1080×1920, downscale only). Per-line crop centre: face-tracked for
  talking shots (x≈1760), centred on the car/detail for the rest.
- **Pace:** 26 clips, none longer than 3.1 s; long lines split at the word nearest their middle; zoom alternates
  push (1.00→1.06) / punch (1.15×); no punch on the in-car close-up (too tight).
- **Graphics:** hook question title, 10/10 stamp, red fact labels and amber tags (generated in
  `engines/remotion/src/projects/kylaqBuildPlan.ts`).
- **Colour:** none (footage as filmed).
- **Audio:** voice high-pass 90 Hz, light denoise, 3:1 compression, -16 LUFS; pops/clicks on labels, boom on 10/10;
  real door and boot slams kept; music "Upbeat Corporate" (Soundrider/Dope, CC BY 3.0, Openverse) 22 dB under voice
  + 4 dB ducking; final -14 LUFS.

## Credit for the description

Music: "Upbeat Corporate" by Soundrider/Dope, licensed under CC BY 3.0 (https://creativecommons.org/licenses/by/3.0/).
