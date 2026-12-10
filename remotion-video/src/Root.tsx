import { Composition } from "remotion";
import { DeUnNumero } from "./DeUnNumero";
import { MinaJaneth } from "./MinaJaneth";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="DeUnNumero"
        component={DeUnNumero}
        durationInFrames={240}
        fps={30}
        width={1280}
        height={720}
        defaultProps={{}}
      />
      <Composition
        id="MinaJaneth"
        component={MinaJaneth}
        durationInFrames={2400}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{}}
      />
    </>
  );
};
