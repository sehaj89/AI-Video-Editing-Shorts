// "Paper & Proof" brand tokens. Source of truth: brand-kit/brand-kit.md (v1.0, approved).
import { loadFont } from "@remotion/fonts";
import { staticFile } from "remotion";

// Fonts are bundled in assets/fonts/paper-and-proof (linked as public/fonts), so renders never need the internet.
const fontFiles: [family: string, file: string, weight: string][] = [
  ["Source Serif 4", "SourceSerif4-Medium.woff2", "500"],
  ["Source Serif 4", "SourceSerif4-SemiBold.woff2", "600"],
  ["Bebas Neue", "BebasNeue-Regular.woff2", "400"],
  ["Inter", "Inter-Regular.woff2", "400"],
  ["Inter", "Inter-SemiBold.woff2", "600"],
];
for (const [family, file, weight] of fontFiles) {
  loadFont({ family, url: staticFile(`fonts/${file}`), weight, format: "woff2" });
}

export const serif = "'Source Serif 4', Georgia, serif";
export const bebas = "'Bebas Neue', Impact, sans-serif";
export const inter = "Inter, Arial, sans-serif";

export const colors = {
  paper: "#D3D1C9",
  offWhite: "#FCFCF7",
  beige: "#EBE7DD",
  signalRed: "#B61E0D",
  stickerRed: "#CB2311",
  amber: "#E4A835",
  yellow: "#FBF583",
  ink: "#1D1D1B",
  white: "#FFFFFF",
  smoke: "rgba(0,0,0,0.65)",
  marker: "#3F6FCD",
} as const;

// Frame layout for 1080x1920 (brand kit section 4)
export const layout = {
  captionCenterY: 1530,
  captionZone: [1380, 1680] as const, // keep labels out of this band
  bottomUiSafe: 220,
  margin: 48,
} as const;

export const motion = {
  popFrames: 6, // 0 -> 1.06 -> 1.00
  labelInFrames: 5,
  lowerThirdInFrames: 8,
  punchIn: 1.15,
  slowPushEnd: 1.06,
  maxScale: 1.25,
} as const;
