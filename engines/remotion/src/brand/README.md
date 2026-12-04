# "Paper & Proof" Remotion templates

Reusable components for the approved brand kit (`brand-kit/brand-kit.md`). Fonts load from
`assets/fonts/paper-and-proof` (linked as `public/fonts`), so renders work offline.

| Component | File | Brand kit section |
|---|---|---|
| `colors`, `layout`, `motion`, font families | `tokens.ts` | 2, 3 |
| `BrandCaptions` (1–3 words, active word yellow) + `groupCaptions` | `BrandCaptions.tsx` | 4 |
| `FactLabel`, `Tag`, `HookTitle`, `LowerThird`, `GhostWord`, `RedX`, `SourceCredit`, `usePop` | `Graphics.tsx` | 3, 7 |
| `Zoom` (`push` 1.00→1.06 over a shot, `punch` 1.15×) | `Graphics.tsx` | 6 |
| `BrandKitDemo` (all of the above) | `BrandKitDemo.tsx` | |

Captions use Remotion's `Caption` type (`@remotion/captions`). Convert Whisper's word timings
(`start`/`end` in seconds) to `{ text: " word", startMs, endMs, timestampMs: startMs, confidence: null }`,
with a space before each word.

Render the demo: `cd engines/remotion && npm run render -- BrandKitDemo out/brand-kit-demo.mp4`
