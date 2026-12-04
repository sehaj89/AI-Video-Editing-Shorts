import { AbsoluteFill, Composition, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

// Install test: 2 s vertical Short frame in the house style
// (paper background, red spec label, word caption box).
export const MyComposition = () => {
  return (
    <Composition
      id="InstallTest"
      component={InstallTest}
      durationInFrames={60}
      fps={30}
      width={1080}
      height={1920}
    />
  );
};

export const InstallTest: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 12 } });
  const captionOpacity = interpolate(frame, [20, 26], [0, 1], { extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ backgroundColor: "#D3D1C9", alignItems: "center", justifyContent: "center" }}>
      <div
        style={{
          transform: `scale(${pop})`,
          backgroundColor: "#B61E0D",
          color: "white",
          fontFamily: "Impact, 'Arial Narrow', sans-serif",
          fontSize: 140,
          padding: "10px 40px",
          textTransform: "uppercase",
        }}
      >
        202 PS
      </div>
      <div
        style={{
          position: "absolute",
          top: 1520,
          opacity: captionOpacity,
          backgroundColor: "rgba(0,0,0,0.65)",
          color: "white",
          fontFamily: "Georgia, serif",
          fontSize: 56,
          padding: "6px 22px",
          borderRadius: 14,
        }}
      >
        Remotion works.
      </div>
    </AbsoluteFill>
  );
};
