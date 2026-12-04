import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { bebas, colors, inter, motion, serif } from "./tokens";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// Pop-in: scale 0 -> 1.06 -> 1.00 over 6 frames (brand kit section 7)
export const usePop = (delay = 0) => {
  const frame = useCurrentFrame() - delay;
  return interpolate(frame, [0, motion.popFrames * 0.6, motion.popFrames], [0, 1.06, 1], {
    ...clamp,
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
};

// Fact label: white Bebas Neue caps on a signal-red bar; slides 40 px from the left + fades in 5 frames.
export const FactLabel: React.FC<{ text: string; size?: number; delay?: number; style?: React.CSSProperties }> = ({
  text,
  size = 96,
  delay = 0,
  style,
}) => {
  const frame = useCurrentFrame() - delay;
  return (
    <div
      style={{
        display: "inline-block",
        background: colors.signalRed,
        color: colors.white,
        fontFamily: bebas,
        fontSize: size,
        lineHeight: 1,
        padding: "10px 22px 4px",
        textTransform: "uppercase",
        opacity: interpolate(frame, [0, motion.labelInFrames], [0, 1], clamp),
        translate: `${interpolate(frame, [0, motion.labelInFrames], [-40, 0], { ...clamp, easing: Easing.out(Easing.cubic) })}px 0`,
        ...style,
      }}
    >
      {text}
    </div>
  );
};

// Secondary tag: Inter SemiBold on an amber pill, pops in.
export const Tag: React.FC<{ text: string; delay?: number; style?: React.CSSProperties }> = ({ text, delay = 0, style }) => {
  const scale = usePop(delay);
  return (
    <div
      style={{
        display: "inline-block",
        background: colors.amber,
        color: colors.ink,
        fontFamily: inter,
        fontWeight: 600,
        fontSize: 30,
        padding: "8px 22px",
        borderRadius: 999,
        scale: String(scale),
        ...style,
      }}
    >
      {text}
    </div>
  );
};

// Hook title (first 3 s): 2-line Source Serif 4 SemiBold, soft yellow, soft shadow.
export const HookTitle: React.FC<{ lines: [string, string?] }> = ({ lines }) => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        position: "absolute",
        top: 150,
        left: 60,
        right: 60,
        textAlign: "center",
        fontFamily: serif,
        fontWeight: 600,
        fontSize: 84,
        lineHeight: 1.0,
        color: colors.yellow,
        textShadow: "0 4px 12px rgba(0,0,0,0.45)",
        opacity: interpolate(frame, [0, 4], [0, 1], clamp),
      }}
    >
      {lines.filter(Boolean).map((l, i) => (
        <div key={i}>{l}</div>
      ))}
    </div>
  );
};

// Lower third: only for a guest or named source. Beige card at y 1180, slides in from the left in 8 frames.
export const LowerThird: React.FC<{ name: string; role: string }> = ({ name, role }) => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        position: "absolute",
        top: 1180,
        left: 0,
        background: colors.beige,
        padding: "22px 40px 22px 48px",
        borderRadius: "0 10px 10px 0",
        translate: `${interpolate(frame, [0, motion.lowerThirdInFrames], [-700, 0], { ...clamp, easing: Easing.out(Easing.cubic) })}px 0`,
      }}
    >
      <div style={{ fontFamily: serif, fontWeight: 600, fontSize: 44, color: colors.ink }}>{name}</div>
      <div style={{ fontFamily: inter, fontSize: 26, color: colors.ink, opacity: 0.75 }}>{role}</div>
    </div>
  );
};

// Giant faded word behind an object.
export const GhostWord: React.FC<{ text: string; top?: number }> = ({ text, top = 330 }) => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        position: "absolute",
        top,
        left: 0,
        right: 0,
        textAlign: "center",
        fontFamily: bebas,
        fontSize: 520,
        lineHeight: 1,
        color: colors.signalRed,
        opacity: interpolate(frame, [0, 10], [0, 0.3], clamp),
      }}
    >
      {text}
    </div>
  );
};

// Red X that draws on over 8 frames.
export const RedX: React.FC<{ size?: number; style?: React.CSSProperties; delay?: number }> = ({ size = 420, style, delay = 0 }) => {
  const frame = useCurrentFrame() - delay;
  const a = interpolate(frame, [0, 4], [1, 0], clamp);
  const b = interpolate(frame, [4, 8], [1, 0], clamp);
  const len = 91;
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" style={style}>
      <path d="M18 20 L82 84" stroke={colors.signalRed} strokeWidth={5} strokeLinecap="round" strokeDasharray={len} strokeDashoffset={a * len} fill="none" />
      <path d="M84 18 L20 82" stroke={colors.signalRed} strokeWidth={5} strokeLinecap="round" strokeDasharray={len} strokeDashoffset={b * len} fill="none" />
    </svg>
  );
};

// Source credit, top-left.
export const SourceCredit: React.FC<{ text: string }> = ({ text }) => (
  <div style={{ position: "absolute", top: 48, left: 48, fontFamily: inter, fontSize: 22, color: colors.ink, opacity: 0.7 }}>{text}</div>
);

// Zoom wrapper for talking-head footage: punch-in (hard 1.15x) or slow push (1.00 -> 1.06 over the shot).
export const Zoom: React.FC<{ mode: "none" | "punch" | "push"; children: React.ReactNode }> = ({ mode, children }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const scale =
    mode === "punch"
      ? motion.punchIn
      : mode === "push"
        ? interpolate(frame, [0, durationInFrames], [1, motion.slowPushEnd], clamp)
        : 1;
  return (
    <div style={{ position: "absolute", inset: 0, scale: String(Math.min(scale, motion.maxScale)), transformOrigin: "50% 33%" }}>
      {children}
    </div>
  );
};
