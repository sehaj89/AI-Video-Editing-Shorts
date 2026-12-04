import type { Caption } from "@remotion/captions";
import React, { useMemo } from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { colors, layout, serif } from "./tokens";

// Word-by-word captions (brand kit section 4):
// 1-3 words per group, white Source Serif 4 on a smoke box, active word in yellow.
// Groups break on punctuation, on pauses over 300 ms, and never split a number from its unit.

type Group = { words: Caption[]; startMs: number; endMs: number };

const UNITS = /^(ps|bhp|hp|nm|km|kmph|cc|l|kg|%|million|billion|lakh|crore|cm|mm|kwh|rpm)[.,!?]?$/i;

export const groupCaptions = (captions: Caption[], maxWords = 3): Group[] => {
  const groups: Group[] = [];
  let cur: Caption[] = [];
  const flush = () => {
    if (cur.length) groups.push({ words: cur, startMs: cur[0].startMs, endMs: cur[cur.length - 1].endMs });
    cur = [];
  };
  captions.forEach((c, i) => {
    const next = captions[i + 1];
    // A number followed by its unit must stay together: if both won't fit, start a new group first.
    const startsNumberUnit = next ? /\d/.test(c.text) && UNITS.test(next.text.trim()) : false;
    if (startsNumberUnit && cur.length + 2 > maxWords) flush();
    cur.push(c);
    const text = c.text.trim();
    const endsPhrase = /[.,!?;:]$/.test(text);
    const pause = next ? next.startMs - c.endMs > 300 : true;
    const nextIsUnit = next ? UNITS.test(next.text.trim()) && /\d/.test(text) : false;
    if (!nextIsUnit && (cur.length >= maxWords || endsPhrase || pause)) flush();
  });
  flush();
  // Keep each group on screen until the next starts (min 0.25 s), so captions never blink off mid-sentence.
  return groups.map((g, i) => ({
    ...g,
    endMs: Math.max(g.startMs + 250, groups[i + 1] ? Math.min(groups[i + 1].startMs, g.endMs + 400) : g.endMs),
  }));
};

export const BrandCaptions: React.FC<{ captions: Caption[]; highlightActive?: boolean }> = ({
  captions,
  highlightActive = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const ms = (frame / fps) * 1000;
  const groups = useMemo(() => groupCaptions(captions), [captions]);
  const group = groups.find((g) => ms >= g.startMs && ms < g.endMs);
  if (!group) return null;
  const single = group.words.length === 1;
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        top: layout.captionCenterY,
        translate: "0 -50%",
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          background: colors.smoke,
          borderRadius: 12,
          padding: "8px 20px",
          fontFamily: serif,
          fontWeight: 500,
          fontSize: 54,
          lineHeight: 1.15,
          color: colors.white,
          whiteSpace: "pre",
        }}
      >
        {group.words.map((w, i) => {
          const active = highlightActive && (single || (ms >= w.startMs && ms < (group.words[i + 1]?.startMs ?? group.endMs)));
          return (
            <span key={i} style={{ color: active ? colors.yellow : colors.white }}>
              {i === 0 ? w.text.trimStart() : w.text}
            </span>
          );
        })}
      </div>
    </div>
  );
};
