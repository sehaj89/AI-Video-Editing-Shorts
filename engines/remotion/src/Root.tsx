import { Composition } from "remotion";
import { MyComposition } from "./Composition";
import { BrandKitDemo } from "./brand/BrandKitDemo";
import { VIRTUS_E25_DURATION, VirtusE25Short } from "./projects/VirtusE25Short";
import { KYLAQ_BUILD_DURATION, KylaqBuildShort } from "./projects/KylaqBuildShort";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <MyComposition />
      <Composition id="BrandKitDemo" component={BrandKitDemo} durationInFrames={180} fps={30} width={1080} height={1920} />
      <Composition id="VirtusE25Short" component={VirtusE25Short} durationInFrames={VIRTUS_E25_DURATION} fps={30} width={1080} height={1920} />
      <Composition id="KylaqBuildShort" component={KylaqBuildShort} durationInFrames={KYLAQ_BUILD_DURATION} fps={30} width={1080} height={1920} />
    </>
  );
};
