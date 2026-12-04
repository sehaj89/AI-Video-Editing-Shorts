import React from "react";
import { AbsoluteFill, Sequence, interpolate, useCurrentFrame } from "remotion";
import { FactLabel, Tag } from "./Graphics";
import { colors, inter, serif } from "./tokens";

// 3 s subscribe end screen (brand kit section 10).
export const SubscribeCard: React.FC<{ headline?: string; tag?: string; credit?: string }> = ({
  headline = "Full video on my channel",
  tag = "Comment what you think",
  credit,
}) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: colors.paper }}>
      <div style={{ position: "absolute", top: 430, left: 60, right: 60, textAlign: "center", fontFamily: serif, fontWeight: 600, fontSize: 84, lineHeight: 1.05, color: colors.ink }}>
        {headline}
      </div>
      <div style={{ position: "absolute", top: 720, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
        <div style={{ scale: String(interpolate(frame, [4, 9, 12], [0, 1.08, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })) }}>
          <FactLabel text="Subscribe" size={150} />
        </div>
      </div>
      <Sequence from={10}>
        <div style={{ position: "absolute", top: 960, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
          <Tag text={tag} />
        </div>
      </Sequence>
      {credit && (
        <div style={{ position: "absolute", bottom: 300, left: 0, right: 0, textAlign: "center", fontFamily: inter, fontSize: 26, color: colors.ink, opacity: 0.6 }}>
          {credit}
        </div>
      )}
    </AbsoluteFill>
  );
};
