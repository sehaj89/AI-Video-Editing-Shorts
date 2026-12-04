# Skill: add sound effects to an edit

Use with `assets/sfx/CATALOG.md` (which sound for which moment, and how loud).

## Steps

1. List every SFX moment in `projects/<project>/working/sfx_cues.csv`:

   ```
   time_s,file,gain_db
   0.00,assets/sfx/impacts/one-shots/thud-low_02.wav,-4
   4.80,assets/sfx/impacts/bass-drop_mid_epidemic.mp3,-8
   9.93,assets/sfx/pops/one-shots/pop_01.wav,-10
   ```

   - Time = when the graphic appears, minus 1–2 frames (0.03–0.07 s).
   - Gains follow the mixing rules in the catalog.
2. Build one ffmpeg command from the cue list: delay each sound with `adelay`, set its level with `volume`, mix with `amix=normalize=0`, then put a limiter on the result so nothing clips.
3. Duck SFX beds (typing, sizzle) under the voice with `sidechaincompress` if they overlap speech.
4. Normalise the final mix to -14 to -16 LUFS (`loudnorm`).
5. Save the command as `projects/<project>/working/mix_sfx.sh` so the mix can be re-run after changes.

## Example (two cues)

```bash
ffmpeg -i edit.mp4 \
  -i assets/sfx/impacts/one-shots/thud-low_02.wav \
  -i assets/sfx/pops/one-shots/pop_01.wav \
  -filter_complex "\
[1:a]volume=-4dB,adelay=0|0[s1];\
[2:a]volume=-10dB,adelay=9930|9930[s2];\
[0:a][s1][s2]amix=inputs=3:normalize=0:duration=first,alimiter=limit=0.9,loudnorm=I=-15:TP=-1.5:LRA=7[a]" \
  -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k out.mp4
```
