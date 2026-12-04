import type { Caption } from "@remotion/captions";
import React from "react";
import { AbsoluteFill, Sequence, useVideoConfig } from "remotion";
import { BrandCaptions } from "./BrandCaptions";
import { FactLabel, GhostWord, HookTitle, LowerThird, RedX, SourceCredit, Tag, usePop, Zoom } from "./Graphics";
import { colors } from "./tokens";

// Demo of every "Paper & Proof" template. Grey shapes stand in for real footage and cutouts.
const w = (text: string, startMs: number, endMs: number): Caption => ({ text, startMs, endMs, timestampMs: startMs, confidence: null });
const demoCaptions: Caption[] = [
  w("Is", 100, 300), w(" this", 300, 550), w(" engine", 550, 1000),
  w(" tuned", 1000, 1400), w(" from", 1400, 1600), w(" factory?", 1600, 2200),
  w(" It", 2300, 2450), w(" makes", 2450, 2800), w(" 202", 2800, 3200), w(" PS", 3200, 3500),
  w(" but", 3700, 3900), w(" not", 3900, 4150), w(" the", 4150, 4300), w(" diesel.", 4300, 4900),
  w(" Here's", 5000, 5300), w(" why.", 5300, 5900),
];

const FakePresenter: React.FC = () => (
  <AbsoluteFill style={{ background: "linear-gradient(180deg,#b9a58c 0%,#8c7a66 45%,#3b3530 100%)" }}>
    <div style={{ position: "absolute", left: 290, top: 420, width: 500, height: 640, borderRadius: "50% 50% 45% 45%", background: "#c99a7c" }} />
    <div style={{ position: "absolute", left: 170, top: 1000, width: 740, height: 920, borderRadius: "300px 300px 0 0", background: "#262626" }} />
  </AbsoluteFill>
);

const Cutout: React.FC = () => {
  const s = usePop();
  return <div style={{ position: "absolute", left: 300, top: 560, width: 480, height: 330, borderRadius: 40, background: "#6f7378", boxShadow: "0 18px 30px rgba(0,0,0,.25)", scale: String(s) }} />;
};

export const BrandKitDemo: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill style={{ background: colors.paper }}>
      {/* A-roll: slow push, then a keyword punch-in on "202 PS" */}
      <Sequence name="Talking head (slow push)" durationInFrames={2.3 * fps}>
        <Zoom mode="push"><FakePresenter /></Zoom>
        <HookTitle lines={["Is This Engine", "Tuned From Factory?"]} />
      </Sequence>
      <Sequence name="Talking head (punch-in 1.15x)" from={2.3 * fps} durationInFrames={1.4 * fps}>
        <Zoom mode="punch"><FakePresenter /></Zoom>
        <Sequence from={0.5 * fps}><div style={{ position: "absolute", top: 1180, left: 330 }}><FactLabel text="202 PS" /></div></Sequence>
      </Sequence>
      {/* Graphics on paper */}
      <Sequence name="Paper graphic" from={3.7 * fps} durationInFrames={2.3 * fps}>
        <AbsoluteFill style={{ background: colors.paper }}>
          <SourceCredit text="Credits: Brand press kit" />
          <GhostWord text="NA" />
          <Cutout />
          <RedX style={{ position: "absolute", left: 330, top: 520 }} delay={6} />
          <div style={{ position: "absolute", top: 930, width: "100%", textAlign: "center" }}><FactLabel text="2.2L Diesel" delay={4} /></div>
          <div style={{ position: "absolute", top: 1060, width: "100%", textAlign: "center" }}><Tag text="In lower variant" delay={8} /></div>
          <Sequence from={0.4 * fps}><LowerThird name="Guest Name" role="Role or source, used once" /></Sequence>
        </AbsoluteFill>
      </Sequence>
      <BrandCaptions captions={demoCaptions} />
    </AbsoluteFill>
  );
};
