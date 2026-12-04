import { Composition } from "remotion";
import { MyComposition } from "./Composition";
import { BrandKitDemo } from "./brand/BrandKitDemo";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <MyComposition />
      <Composition id="BrandKitDemo" component={BrandKitDemo} durationInFrames={180} fps={30} width={1080} height={1920} />
    </>
  );
};
