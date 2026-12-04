import type { Caption } from "@remotion/captions";
import { Audio, Video } from "@remotion/media";
import React from "react";
import { AbsoluteFill, Img, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { BrandCaptions } from "./BrandCaptions";
import { FactLabel } from "./Graphics";
import { colors, motion } from "./tokens";

// Reusable "clips from one long video" vertical Short (brand kit: Paper & Proof).
// The cut A-roll is pre-rendered (all clips joined, voice levelled), so clip i plays
// from `at` on that file. Each clip has its own vertical crop and zoom.

export type Clip = {
  at: number; // start (s) on the cut A-roll
  dur: number; // length (s)
  cropX: number; // horizontal centre of the 9:16 crop, in source pixels (source width = srcW)
  zoom?: "none" | "push" | "punch"; // brand: push 1.00->1.06, punch 1.15x
  label?: { text: string; at: number; top?: number }; // fact label, `at` seconds into the clip
  // Optional picture that replaces the A-roll picture (A-roll audio keeps playing):
  // - "broll": landscape clip letterboxed on off-white (brand kit section 7), slow push inside the frame
  // - "photo": still, full-bleed 9:16 crop with a slow push (Ken Burns)
  visual?:
    | { kind: "broll"; src: string; start?: number; centerY?: number }
    | { kind: "photo"; src: string; imgW: number; imgH: number; cropX: number };
};

type Props = {
  aroll: string; // file under public/
  voice: string; // file under public/
  srcW: number;
  srcH: number;
  clips: Clip[];
  captions: Caption[];
  sfx?: [number, string, number][]; // [time on output (s), file under public/, volume]
  endCard?: React.ReactNode;
  endCardSeconds?: number;
  overlays?: React.ReactNode; // labels, titles etc. on the output timeline, above video, below captions
};

const BrollView: React.FC<{ v: { src: string; start?: number; centerY?: number }; dur: number; zoom?: Clip["zoom"] }> = ({ v, dur, zoom }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const z = zoom === "punch" ? 1.08 : interpolate(frame, [0, dur * fps], [1, 1.06], { extrapolateRight: "clamp" });
  const h = 608;
  const cy = v.centerY ?? 900;
  return (
    <AbsoluteFill style={{ background: colors.offWhite }}>
      <div style={{ position: "absolute", left: 0, top: cy - h / 2, width: 1080, height: h, overflow: "hidden" }}>
        <Video src={staticFile(v.src)} trimBefore={Math.round((v.start ?? 0) * fps)} muted style={{ width: 1080, height: h, scale: String(z) }} />
      </div>
    </AbsoluteFill>
  );
};

const PhotoView: React.FC<{ v: { src: string; imgW: number; imgH: number; cropX: number }; dur: number; zoom?: Clip["zoom"] }> = ({ v, dur, zoom }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = 1920 / v.imgH;
  const w = v.imgW * s;
  const left = Math.min(0, Math.max(1080 - w, -(v.cropX * s - 540)));
  const base = interpolate(frame, [0, dur * fps], [1, 1.08], { extrapolateRight: "clamp" });
  const z = zoom === "punch" ? base * motion.punchIn : base;
  return (
    <AbsoluteFill style={{ background: "#000", overflow: "hidden" }}>
      <Img src={staticFile(v.src)} style={{ position: "absolute", height: 1920, width: w, left, top: 0, maxWidth: "none", scale: String(Math.min(z, motion.maxScale)), transformOrigin: "50% 45%" }} />
    </AbsoluteFill>
  );
};

const ClipView: React.FC<{ clip: Clip; aroll: string; srcW: number; srcH: number }> = ({ clip, aroll, srcW, srcH }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (clip.visual?.kind === "broll") return <BrollView v={clip.visual} dur={clip.dur} zoom={clip.zoom} />;
  if (clip.visual?.kind === "photo") return <PhotoView v={clip.visual} dur={clip.dur} zoom={clip.zoom} />;
  const s = 1920 / srcH; // fill the frame height
  const w = srcW * s;
  const left = Math.min(0, Math.max(1080 - w, -(clip.cropX * s - 540)));
  const z =
    clip.zoom === "punch"
      ? motion.punchIn
      : clip.zoom === "push"
        ? interpolate(frame, [0, clip.dur * fps], [1, motion.slowPushEnd], { extrapolateRight: "clamp" })
        : 1;
  return (
    <AbsoluteFill style={{ background: "#000", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, scale: String(Math.min(z, motion.maxScale)), transformOrigin: "50% 40%" }}>
        <Video src={staticFile(aroll)} trimBefore={Math.round(clip.at * fps)} muted style={{ position: "absolute", height: 1920, width: w, left, top: 0, maxWidth: "none" }} />
      </div>
      {clip.label && (
        <Sequence from={Math.round(clip.label.at * fps)}>
          <div style={{ position: "absolute", top: clip.label.top ?? 260, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
            <FactLabel text={clip.label.text} size={96} />
          </div>
        </Sequence>
      )}
    </AbsoluteFill>
  );
};

export const clipShortDuration = (clips: Clip[], endCardSeconds = 3) =>
  Math.round((clips.reduce((a, c) => a + c.dur, 0) + endCardSeconds) * 30);

export const ClipShort: React.FC<Props> = ({ aroll, voice, srcW, srcH, clips, captions, sfx = [], endCard, endCardSeconds = 3, overlays }) => {
  const { fps } = useVideoConfig();
  let t = 0;
  const placed = clips.map((c) => {
    const from = t;
    t += c.dur;
    return { c, from };
  });
  const total = t;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {placed.map(({ c, from }, i) => (
        <Sequence key={i} name={`Clip ${i + 1}`} from={Math.round(from * fps)} durationInFrames={Math.round(c.dur * fps)}>
          <ClipView clip={c} aroll={aroll} srcW={srcW} srcH={srcH} />
        </Sequence>
      ))}
      {endCard && (
        <Sequence name="End card" from={Math.round(total * fps)} durationInFrames={Math.round(endCardSeconds * fps)}>
          {endCard}
        </Sequence>
      )}
      {overlays}
      <Sequence durationInFrames={Math.round(total * fps)}>
        <BrandCaptions captions={captions} />
      </Sequence>
      <Audio src={staticFile(voice)} />
      {sfx.map(([time, file, vol], i) => (
        <Sequence key={i} from={Math.round(time * fps)} name={`SFX ${file.split("/").pop()}`}>
          <Audio src={staticFile(file)} volume={vol} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
