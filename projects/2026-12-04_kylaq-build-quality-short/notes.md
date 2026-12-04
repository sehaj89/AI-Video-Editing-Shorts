# Notes: Kylaq build-quality Short

## Output

- **Final (v2):** `exports/2026-12-04_kylaq-build-quality_shorts_v2.mp4` (75.5 s, 1080×1920, 30 fps, -14.0 LUFS, peak -1.5 dBFS)
- v1: `exports/2026-12-04_kylaq-build-quality_shorts_v1.mp4` (55.9 s, first version)

## v2 changes (creator feedback, 2026-12-04)

- Music: back to the quiet "Ambient Voyager" (Zeropage, CC BY 3.0), 21 dB under voice + 4 dB ducking.
- "5-star Bharat NCAP" label moved to the middle of the frame (y 880), off the face; 10/10 stamp moved to chest height.
- Boot slam line removed.
- Creator photos (`media/photos/`) used where the footage shook (measured with phase correlation: panel gaps, airbags,
  roof had 2–4 px/frame motion): hook = DSC04176, panel gaps = DSC04173, airbags = DSC04171, roof = DSC04180.
  Door/slam/hinge shots kept (they show the thing) but stabilised with vidstab.
- Creator B-roll (11 clips, Drive folder, flat log profile, 1080p): graded to match the photos
  (`media/broll_grade.txt`: levels 0.14–0.68, gamma 0.85, sat ×2.2, contrast 1.08, slight cool), letterboxed on
  off-white per the brand kit (no upscaling). Used for panel gaps, airbags, "loha solid" and roof.
- New lines: 6 airbags (4:49), steering "I love the steering… two-spoke… very sporty" (14:25), spare wheel "spare wheel
  milna ab bahut badi cheez… for 2026 it's a privilege" (11:22, 11:03), and the new closer "kya cheez aapko fail nahi
  karegi… body shell integrity… This won't fail you, no matter what" (22:17).
- Dropped for length: boot slam, rust/corrosion claim, old "top notch" closer.
- Note: v2 is 75 s (brand kit allows 1–2 min explainers); YouTube Shorts accepts up to 3 min.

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

v2: Music: "Ambient Voyager" by Zeropage, licensed under CC BY 3.0 (https://creativecommons.org/licenses/by/3.0/).
(v1 used "Upbeat Corporate" by Soundrider/Dope, CC BY 3.0.)
