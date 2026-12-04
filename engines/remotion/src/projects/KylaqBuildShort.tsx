import React from "react";
import { Sequence, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { ClipShort, clipShortDuration } from "../brand/ClipShort";
import { FactLabel, HookTitle, Tag } from "../brand/Graphics";
import { SubscribeCard } from "../brand/SubscribeCard";
import { bebas, colors } from "../brand/tokens";
import { captions } from "./kylaqBuildCaptions";
import { AROLL_SECONDS, clips, labels } from "./kylaqBuildPlan";

// Skoda Kylaq build-quality Short: best positive moments from the 23:43 review, non-sequential.
// Footage used as filmed (vertical crops of the 4K source, no grade). Brand kit: Paper & Proof v1.0.

export const KYLAQ_BUILD_DURATION = clipShortDuration(clips, 3);

// Giant "10/10" stamp for the hook: slams in big and settles (pattern interrupt).
const Stamp: React.FC<{ text: string; top: number }> = ({ text, top }) => {
  const frame = useCurrentFrame();
  return (
    <div style={{ position: "absolute", top, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
      <div
        style={{
          background: colors.signalRed, color: "#fff", fontFamily: bebas, fontSize: 240, lineHeight: 1, padding: "16px 40px 4px",
          scale: String(interpolate(frame, [0, 3, 6], [1.8, 0.95, 1], { extrapolateRight: "clamp" })),
          opacity: interpolate(frame, [0, 2], [0, 1], { extrapolateRight: "clamp" }),
          rotate: "-3deg", boxShadow: "0 18px 40px rgba(0,0,0,.35)",
        }}
      >
        {text}
      </div>
    </div>
  );
};

const Overlays: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <>
      <Sequence name="Hook title" durationInFrames={Math.round(2.9 * fps)}>
        <HookTitle lines={["Is the Kylaq Really", "Built Solid?"]} />
      </Sequence>
      {labels.map((l, i) => (
        <Sequence key={i} name={`Label ${l.text}`} from={Math.round(l.from * fps)} durationInFrames={Math.round((l.to - l.from) * fps)}>
          {l.kind === "big" ? (
            <Stamp text={l.text} top={l.top} />
          ) : (
            <div style={{ position: "absolute", top: l.top, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
              {l.kind === "tag" ? <Tag text={l.text} /> : <FactLabel text={l.text} size={96} />}
            </div>
          )}
        </Sequence>
      ))}
    </>
  );
};

// SFX: [output time (s), file under public/, volume]
const sfx: [number, string, number][] = [
  [0.0, "sfx/whooshes/whoosh-swipe_openverse-freesound.mp3", 0.22],
  [2.02, "sfx/impacts/one-shots/thud-low_02.wav", 0.9], // 10/10 stamp
  ...labels
    .filter((l) => l.kind !== "big")
    .map((l, i): [number, string, number] =>
      l.kind === "tag"
        ? [l.from - 0.04, `sfx/clicks/one-shots/click_0${(i % 6) + 1}.wav`, 0.3]
        : [l.from - 0.04, `sfx/pops/one-shots/pop_0${(i % 3) + 1}.wav`, 0.3],
    ),
  [AROLL_SECONDS + 0.12, "sfx/pops/one-shots/pop_02.wav", 0.35],
  [AROLL_SECONDS + 0.4, "sfx/cta/ding_microwave-finish_epidemic.mp3", 0.12],
];

export const KylaqBuildShort: React.FC = () => (
  <ClipShort
    aroll="kylaq-build/aroll.mp4"
    voice="kylaq-build/voice.wav"
    srcW={1080}
    srcH={1920}
    clips={clips}
    captions={captions}
    sfx={sfx}
    overlays={<Overlays />}
    endCard={<SubscribeCard headline="Full review on my channel" tag="Would you buy the Kylaq?" />}
  />
);
