import { Audio, Video } from "@remotion/media";
import React from "react";
import { AbsoluteFill, Img, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { BrandCaptions } from "../brand/BrandCaptions";
import { FactLabel, GhostWord, RedX, SourceCredit, Tag, usePop, Zoom } from "../brand/Graphics";
import { bebas, colors, inter, serif } from "../brand/tokens";
import { captions } from "./virtusE25Captions";

// "Virtus is E25, my Kylaq is E20" Short. Brand kit: Paper & Proof v1.0.
// All times below are seconds on the cut A-roll (render/aroll.mp4), which starts at 0.
// Raw footage is used as filmed (no colour grade), per the creator's request.

const f = (s: number) => Math.round(s * 30);
const A = (p: string) => staticFile(`virtus-e25/${p}`);
const SFX = (p: string) => staticFile(`sfx/${p}`);
const AROLL_END = 51.88;
export const VIRTUS_E25_DURATION = f(AROLL_END + 3);

// Source is 1920x1080 with the face centred at x = 1003 px.
const FACE_X = 1003;

// Full-screen 9:16 crop of the talking head (scale 1920/1080 = 1.778).
const FaceFull: React.FC<{ from: number; zoom?: "none" | "punch" | "push" }> = ({ from, zoom = "push" }) => {
  const s = 1920 / 1080;
  return (
    <AbsoluteFill style={{ background: "#000", overflow: "hidden" }}>
      <Zoom mode={zoom}>
        <Video
          src={A("aroll.mp4")}
          trimBefore={f(from)}
          muted
          style={{ position: "absolute", height: 1920, width: 1920 * s, left: -(FACE_X * s - 540), top: 0, maxWidth: "none" }}
        />
      </Zoom>
    </AbsoluteFill>
  );
};

// Split screen: top 864 px panel, talking head in the bottom 1056 px (scale 1056/1080, no upscaling).
const FaceBottom: React.FC<{ from: number }> = ({ from }) => {
  const s = 1056 / 1080;
  return (
    <div style={{ position: "absolute", left: 0, top: 864, width: 1080, height: 1056, overflow: "hidden", background: "#000" }}>
      <Video
        src={A("aroll.mp4")}
        trimBefore={f(from)}
        muted
        style={{ position: "absolute", height: 1056, width: 1920 * s, left: -(FACE_X * s - 540), top: 0, maxWidth: "none" }}
      />
    </div>
  );
};

const TopPanel: React.FC<{ children?: React.ReactNode; bg?: string }> = ({ children, bg = colors.paper }) => (
  <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 864, overflow: "hidden", background: bg }}>{children}</div>
);

const TopClip: React.FC<{ src: string }> = ({ src }) => (
  <TopPanel bg="#000">
    <Video src={A(src)} muted style={{ width: 1080, height: 864 }} />
  </TopPanel>
);

// Cutout that pops in (scale 0 -> 1.06 -> 1) with a soft shadow, or a red sticker outline over the face.
const Cutout: React.FC<{ src: string; width: number; left: number; top: number; sticker?: boolean; delay?: number }> = ({
  src, width, left, top, sticker = false, delay = 0,
}) => {
  const scale = usePop(delay);
  const outline = [-6, 6].flatMap((x) => [-6, 6].map((y) => `drop-shadow(${x}px ${y}px 0 ${colors.stickerRed})`)).join(" ");
  return (
    <Img
      src={A(src)}
      style={{
        position: "absolute", width, left, top, scale: String(scale),
        filter: sticker ? `${outline} drop-shadow(0 18px 30px rgba(0,0,0,.35))` : "drop-shadow(0 18px 30px rgba(0,0,0,.25))",
      }}
    />
  );
};

const VwBadge: React.FC<{ size: number; style?: React.CSSProperties; delay?: number }> = ({ size, style, delay = 0 }) => {
  const scale = usePop(delay);
  return (
    <div style={{ width: size, height: size, borderRadius: size, background: "#001E50", display: "flex", alignItems: "center", justifyContent: "center", scale: String(scale), ...style }}>
      <Img src={A("vw_logo_white.png")} style={{ width: size * 0.9, height: size * 0.9 }} />
    </div>
  );
};

const SkodaBadge: React.FC<{ size: number; style?: React.CSSProperties; delay?: number }> = ({ size, style, delay = 0 }) => {
  const scale = usePop(delay);
  return (
    <div style={{ width: size, height: size, borderRadius: size, background: "#0E3A2F", display: "flex", alignItems: "center", justifyContent: "center", scale: String(scale), ...style }}>
      <Img src={A("skoda_logo_green.png")} style={{ width: size * 0.78, height: size * 0.78 }} />
    </div>
  );
};

const BigWord: React.FC<{ text: string; top: number; size?: number }> = ({ text, top, size = 300 }) => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        position: "absolute", top, left: 0, right: 0, textAlign: "center", fontFamily: bebas, fontSize: size, lineHeight: 0.9,
        color: colors.signalRed,
        scale: String(interpolate(frame, [0, 3, 6], [1.6, 0.96, 1], { extrapolateRight: "clamp" })),
        opacity: interpolate(frame, [0, 2], [0, 1], { extrapolateRight: "clamp" }),
      }}
    >
      {text}
    </div>
  );
};

const Center: React.FC<{ top: number; children: React.ReactNode }> = ({ top, children }) => (
  <div style={{ position: "absolute", top, left: 0, right: 0, display: "flex", justifyContent: "center" }}>{children}</div>
);

const ChecklistRow: React.FC<{ n: number; text: string; top: number }> = ({ n, text, top }) => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        position: "absolute", top, left: 70, right: 60, display: "flex", alignItems: "center", gap: 22,
        opacity: interpolate(frame, [0, 5], [0, 1], { extrapolateRight: "clamp" }),
        translate: `${interpolate(frame, [0, 5], [-40, 0], { extrapolateRight: "clamp" })}px 0`,
      }}
    >
      <div style={{ background: colors.signalRed, color: "#fff", fontFamily: bebas, fontSize: 64, lineHeight: 1, padding: "8px 18px 2px" }}>{n}</div>
      <div style={{ fontFamily: serif, fontWeight: 600, fontSize: 46, color: colors.ink, lineHeight: 1.1 }}>{text}</div>
    </div>
  );
};

const SubscribeCard: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: colors.paper }}>
      <div style={{ position: "absolute", top: 430, left: 60, right: 60, textAlign: "center", fontFamily: serif, fontWeight: 600, fontSize: 84, lineHeight: 1.05, color: colors.ink }}>
        Full video on my channel
      </div>
      <Center top={720}>
        <div style={{ scale: String(interpolate(frame, [4, 9, 12], [0, 1.08, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })) }}>
          <FactLabel text="Subscribe" size={150} />
        </div>
      </Center>
      <Sequence from={10}>
        <Center top={960}><Tag text="Comment what your dealer said" /></Center>
      </Sequence>
      <div style={{ position: "absolute", bottom: 300, left: 0, right: 0, textAlign: "center", fontFamily: inter, fontSize: 26, color: colors.ink, opacity: 0.6 }}>
        Images and footage: Škoda Auto, Volkswagen India
      </div>
    </AbsoluteFill>
  );
};

// Sound effects: [time on A-roll timeline (s), file under assets/sfx, linear volume]
const sfx: [number, string, number][] = [
  [0.0, "pops/one-shots/pop_01.wav", 0.3], // Virtus pops in
  [1.75, "clicks/one-shots/click_01.wav", 0.35], // tag
  [3.82, "impacts/one-shots/thud-low_02.wav", 0.9], // E25 slam
  [4.27, "clicks/one-shots/click_02.wav", 0.35], // MATERIAL COMPLIANT
  [5.62, "whooshes/whoosh-swipe_openverse-freesound.mp3", 0.25], // to face
  [7.0, "pops/one-shots/pop_02.wav", 0.3], // Kylaq sticker
  [7.5, "clicks/one-shots/click_03.wav", 0.35],
  [14.02, "pops/one-shots/pop_03.wav", 0.3], // Skoda logo
  [14.66, "pops/one-shots/pop_01.wav", 0.3], // VW logo
  [17.5, "whooshes/whoosh-swipe_openverse-freesound.mp3", 0.25], // to compare
  [17.6, "pops/one-shots/pop_02.wav", 0.3], // Virtus
  [18.0, "clicks/one-shots/click_04.wav", 0.35], // Officially tag
  [20.04, "impacts/one-shots/thud-low_01.wav", 0.7], // E20
  [24.62, "clicks/one-shots/click_05.wav", 0.3], // punch-in on galti
  [25.48, "whooshes/whoosh-swipe_openverse-freesound.mp3", 0.25],
  [25.5, "clicks/one-shots/click_06.wav", 0.35], // MATERIAL COMPLIANT
  [27.88, "clicks/one-shots/click_01.wav", 0.35],
  [29.4, "clicks/one-shots/click_02.wav", 0.35],
  [30.86, "clicks/one-shots/snap_01.wav", 0.35], // red X
  [31.74, "pops/one-shots/pop_03.wav", 0.3], // Engine untouched
  [33.28, "clicks/one-shots/click_03.wav", 0.35], // 1.0 TSI
  [34.28, "clicks/one-shots/click_04.wav", 0.35], // 1.5 TSI
  [36.18, "clicks/one-shots/click_05.wav", 0.35], // SAME POWER
  [37.1, "clicks/one-shots/click_06.wav", 0.35], // SAME MILEAGE
  [38.46, "pops/one-shots/pop_01.wav", 0.3], // exactly the same
  [39.7, "impacts/bass-drop_mid_epidemic.mp3", 0.45], // section change
  [39.76, "clicks/one-shots/click_01.wav", 0.35], // ONLY MATERIALS CHANGED
  [44.02, "pops/one-shots/pop_02.wav", 0.3], // injectors
  [45.0, "pops/one-shots/pop_03.wav", 0.3], // hoses
  [45.7, "pops/one-shots/pop_01.wav", 0.3], // pumps
  [46.3, "whooshes/whoosh-swipe_openverse-freesound.mp3", 0.25], // to checklist
  [46.34, "clicks/one-shots/click_02.wav", 0.35],
  [47.0, "clicks/one-shots/click_03.wav", 0.3],
  [48.3, "clicks/one-shots/click_04.wav", 0.3],
  [49.6, "clicks/one-shots/click_05.wav", 0.3],
  [50.8, "clicks/one-shots/click_06.wav", 0.3],
  [AROLL_END + 0.12, "pops/one-shots/pop_02.wav", 0.35], // subscribe
  [AROLL_END + 0.4, "cta/ding_microwave-finish_epidemic.mp3", 0.12],
];

export const VirtusE25Short: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill style={{ background: colors.paper }}>
      {/* 1. Hook (graphic): Virtus + giant E25, 0-5.65 s */}
      <Sequence name="Hook: Virtus E25" durationInFrames={f(5.65)}>
        <AbsoluteFill style={{ background: colors.paper }}>
          <SourceCredit text="Image: Volkswagen India (current Virtus)" />
          {/* Car on screen from the first frame: the hook must read instantly */}
          <Cutout src="virtus_front34.png" width={900} left={90} top={250} />
          <VwBadge size={120} style={{ position: "absolute", left: 90, top: 150 }} delay={2} />
          <Sequence from={f(1.75)}><Center top={600}><Tag text="Volkswagen Virtus" /></Center></Sequence>
          <Sequence from={f(3.82)}><BigWord text="E25" top={720} size={340} /></Sequence>
          <Sequence from={f(4.27)}><Center top={1060}><FactLabel text="Material compliant" size={84} /></Center></Sequence>
        </AbsoluteFill>
      </Sequence>

      {/* 2. Face: "Maine Skoda ki Kylaq purchase kari hai, last week" */}
      <Sequence name="Face: my Kylaq" from={f(5.65)} durationInFrames={f(9.2 - 5.65)}>
        <FaceFull from={5.65} />
        <Sequence from={f(7.0 - 5.65)}>
          <Cutout src="kylaq_front34.png" width={560} left={470} top={1000} sticker />
          <Sequence from={f(0.5)}><div style={{ position: "absolute", top: 1255, left: 560 }}><FactLabel text="My Kylaq" size={80} /></div></Sequence>
        </Sequence>
      </Sequence>

      {/* 3. Split: official Virtus footage, then logos on "Skoda ya Volkswagen" */}
      <Sequence name="Split: the question" from={f(9.2)} durationInFrames={f(17.55 - 9.2)}>
        <FaceBottom from={9.2} />
        <Sequence durationInFrames={f(2.8)}><TopClip src="vw_bridge.mp4" /></Sequence>
        <Sequence from={f(2.8)} durationInFrames={f(1.5)}><TopClip src="vw_red_drive.mp4" /></Sequence>
        <Sequence from={f(4.3)}>
          <TopPanel>
            <Sequence from={f(14.02 - 13.5)}><SkodaBadge size={260} style={{ position: "absolute", left: 180, top: 300 }} /></Sequence>
            <Sequence from={f(14.66 - 13.5)}><VwBadge size={260} style={{ position: "absolute", left: 640, top: 300 }} /></Sequence>
            <Sequence from={f(15.4 - 13.5)}><Center top={640}><Tag text="Same Chakan plant · same TSI engines" /></Center></Sequence>
          </TopPanel>
        </Sequence>
      </Sequence>

      {/* 4. Compare: Virtus E25 vs Kylaq E20 */}
      <Sequence name="Compare: E25 vs E20" from={f(17.55)} durationInFrames={f(21.1 - 17.55)}>
        <AbsoluteFill style={{ background: colors.paper }}>
          <SourceCredit text="Images: Volkswagen India, Škoda Auto" />
          <Cutout src="virtus_front34.png" width={640} left={60} top={200} />
          <div style={{ position: "absolute", top: 300, left: 730 }}><FactLabel text="E25" size={120} /></div>
          <Sequence from={f(18.0 - 17.55)}><Center top={560}><Tag text="Officially listed" /></Center></Sequence>
          <Cutout src="kylaq_side.png" width={640} left={60} top={700} delay={3} />
          <Sequence from={f(20.04 - 17.55)}><div style={{ position: "absolute", top: 790, left: 730 }}><FactLabel text="E20" size={120} /></div></Sequence>
        </AbsoluteFill>
      </Sequence>

      {/* 5. Face: the fear, punch-in on "galti" */}
      <Sequence name="Face: worry" from={f(21.1)} durationInFrames={f(24.6 - 21.1)}>
        <FaceFull from={21.1} />
      </Sequence>
      <Sequence name="Face: punch-in galti" from={f(24.6)} durationInFrames={f(25.45 - 24.6)}>
        <FaceFull from={24.6} zoom="punch" />
      </Sequence>

      {/* 6. Split: what material-compliant means */}
      <Sequence name="Split: material compliant" from={f(25.45)} durationInFrames={f(32.85 - 25.45)}>
        <FaceBottom from={25.45} />
        <TopPanel>
          <Sequence from={f(25.5 - 25.45)}><Center top={110}><FactLabel text="Material compliant =" size={92} /></Center></Sequence>
          <Sequence from={f(27.88 - 25.45)}><Center top={300}><FactLabel text="Mechanical changes" size={80} /></Center></Sequence>
          <Sequence from={f(29.4 - 25.45)}><Center top={430}><FactLabel text="Re-tuning" size={80} /></Center></Sequence>
          <Sequence from={f(30.86 - 25.45)}><RedX size={420} style={{ position: "absolute", left: 330, top: 220 }} /></Sequence>
          <Sequence from={f(31.74 - 25.45)}><Center top={690}><Tag text="Engine untouched" /></Center></Sequence>
        </TopPanel>
      </Sequence>

      {/* 7. Split: same TSI engines, official footage then labels */}
      <Sequence name="Split: TSI same" from={f(32.85)} durationInFrames={f(39.7 - 32.85)}>
        <FaceBottom from={32.85} />
        <Sequence durationInFrames={f(1.6)}><TopClip src="vw_grille.mp4" /></Sequence>
        <Sequence from={f(1.6)} durationInFrames={f(1.5)}><TopClip src="vw_red_drive.mp4" /></Sequence>
        <Sequence from={f(3.1)}>
          <TopPanel>
            <GhostWord text="TSI" top={180} />
            <Sequence from={f(36.18 - 35.95)}><Center top={380}><FactLabel text="Same power" size={92} /></Center></Sequence>
            <Sequence from={f(37.1 - 35.95)}><Center top={520}><FactLabel text="Same mileage" size={92} /></Center></Sequence>
            <Sequence from={f(38.46 - 35.95)}><Center top={680}><Tag text="Exactly the same" /></Center></Sequence>
          </TopPanel>
        </Sequence>
        <Sequence from={f(33.28 - 32.85)} durationInFrames={f(35.95 - 33.28)}><div style={{ position: "absolute", top: 90, left: 60 }}><FactLabel text="1.0 TSI" size={96} /></div></Sequence>
        <Sequence from={f(34.28 - 32.85)} durationInFrames={f(35.95 - 34.28)}><div style={{ position: "absolute", top: 230, left: 60 }}><FactLabel text="1.5 TSI" size={96} /></div></Sequence>
      </Sequence>

      {/* 8. Full paper: only materials changed */}
      <Sequence name="Paper: materials" from={f(39.7)} durationInFrames={f(46.3 - 39.7)}>
        <AbsoluteFill style={{ background: colors.paper }}>
          <GhostWord text="E25" top={330} />
          <Sequence from={f(39.76 - 39.7)}><Center top={200}><FactLabel text="Only materials changed" size={92} /></Center></Sequence>
          <Sequence from={f(44.02 - 39.7)}><Center top={560}><FactLabel text="Fuel injectors" size={110} /></Center></Sequence>
          <Sequence from={f(45.0 - 39.7)}><Center top={720}><FactLabel text="Hoses" size={110} /></Center></Sequence>
          <Sequence from={f(45.7 - 39.7)}><Center top={880}><FactLabel text="Pumps" size={110} /></Center></Sequence>
          <Sequence from={f(41.0 - 39.7)}><Center top={1080}><Tag text="Built to handle 25% ethanol" /></Center></Sequence>
        </AbsoluteFill>
      </Sequence>

      {/* 9. Split: owner checklist (from the long video's description) */}
      <Sequence name="Split: checklist" from={f(46.3)} durationInFrames={f(AROLL_END - 46.3)}>
        <FaceBottom from={46.3} />
        <TopPanel>
          <Sequence from={f(46.34 - 46.3)}><div style={{ position: "absolute", top: 70, left: 70 }}><FactLabel text="Owner checklist" size={96} /></div></Sequence>
          <Sequence from={f(47.0 - 46.3)}><ChecklistRow n={1} text="Check your fuel-lid sticker" top={250} /></Sequence>
          <Sequence from={f(48.3 - 46.3)}><ChecklistRow n={2} text="Ask Skoda in writing (with VIN)" top={390} /></Sequence>
          <Sequence from={f(49.6 - 46.3)}><ChecklistRow n={3} text="Keep using E20 till confirmed" top={530} /></Sequence>
          <Sequence from={f(50.8 - 46.3)}><ChecklistRow n={4} text="Don't panic" top={670} /></Sequence>
        </TopPanel>
      </Sequence>

      {/* 10. Subscribe screen, 3 s */}
      <Sequence name="Subscribe" from={f(AROLL_END)}>
        <SubscribeCard />
      </Sequence>

      {/* Captions over everything except the subscribe screen */}
      <Sequence durationInFrames={f(AROLL_END)}>
        <BrandCaptions captions={captions} />
      </Sequence>

      {/* Audio: voice (already levelled to -16 LUFS) + SFX. Music bed is mixed afterwards with ducking. */}
      <Audio src={A("voice.wav")} />
      {sfx.map(([t, file, vol], i) => (
        <Sequence key={i} from={Math.round(t * fps)} name={`SFX ${file.split("/").pop()}`}>
          <Audio src={SFX(file)} volume={vol} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
