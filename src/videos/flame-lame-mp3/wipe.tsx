import type {
  TransitionPresentation,
  TransitionPresentationComponentProps,
} from "@remotion/transitions";
import { AbsoluteFill, Easing, interpolate } from "remotion";
import { C } from "./theme";

type Props = Record<string, never>;

// Story-seam wipe: the old story drifts left, the new one slides in over it
// with a white-and-red keyline on its leading edge. Short and hard, no blur.
const DeskWipe: React.FC<TransitionPresentationComponentProps<Props>> = ({
  children,
  presentationDirection,
  presentationProgress,
}) => {
  const t = interpolate(presentationProgress, [0, 1], [0, 1], {
    easing: Easing.bezier(0.23, 1, 0.32, 1),
  });
  if (presentationDirection === "entering") {
    return (
      <AbsoluteFill style={{ transform: `translateX(${(1 - t) * 100}%)` }}>
        {children}
        <AbsoluteFill
          style={{ left: 0, top: 0, bottom: 0, width: 14, background: C.white }}
        />
        <AbsoluteFill
          style={{ left: 14, top: 0, bottom: 0, width: 16, background: C.red }}
        />
      </AbsoluteFill>
    );
  }
  return <AbsoluteFill style={{ transform: `translateX(${-t * 14}%)` }}>{children}</AbsoluteFill>;
};

export const deskWipe = (): TransitionPresentation<Props> => ({
  component: DeskWipe,
  props: {},
});
