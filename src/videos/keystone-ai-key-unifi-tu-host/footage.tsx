import { Loop, OffthreadVideo } from "remotion";
import { C } from "./palette";

// A stock clip cropped to fill the frame, dimmed and blue-tinted so the white
// linework over it stays readable. Loops when the shot outlasts the clip.
export const Footage: React.FC<{
  src: string;
  duration: number;
  trim?: number;
  playbackRate?: number;
  objectPosition?: string;
}> = ({ src, duration, trim = 0, playbackRate = 1, objectPosition = "50% 50%" }) => (
  <Loop durationInFrames={Math.round(duration * 60 * playbackRate)}>
    <div style={{ position: "absolute", inset: 0 }}>
      <OffthreadVideo
        src={src}
        muted
        trimBefore={trim}
        playbackRate={playbackRate}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition,
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `linear-gradient(${C.deep}F2, ${C.deep}F2)`,
          mixBlendMode: "multiply",
        }}
      />
      <div style={{ position: "absolute", inset: 0, backgroundColor: `${C.paper}66` }} />
    </div>
  </Loop>
);
