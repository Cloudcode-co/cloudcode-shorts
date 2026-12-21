import React from "react";
import { Img, Loop, OffthreadVideo, interpolate } from "remotion";
import { asset } from "./palette";

// Every scene in this news bulletin sits on its own full-frame picture
// (a photo of the subject, or a stock clip), darkened about 55% and slowly
// zooming — never a flat colour. `kind: "img"` uses a still (the story page's
// share image / a photo); `kind: "video"` loops a stock clip.

const DARKEN = "rgba(4, 12, 28, 0.62)";

export const Backdrop: React.FC<{
  src: string;
  len: number;
  kind?: "img" | "video";
  zoom?: number;
  pos?: string;
  trimBefore?: number;
  loopSeconds?: number;
  playbackRate?: number;
}> = ({ src, len, kind = "img", zoom = 0.07, pos = "50% 50%", trimBefore = 0, loopSeconds = 6, playbackRate = 1 }) => {
  const scale = interpolate(1, [0, len], [1, 1 + zoom], {
    // constant slow push-in
    easing: (t: number) => t,
  });
  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", background: "#050d1d" }}>
      <div style={{ position: "absolute", inset: 0, transform: `scale(${scale})` }}>
        {kind === "video" ? (
          <Loop durationInFrames={Math.round(loopSeconds * 60)}>
            <OffthreadVideo
              src={asset(src)}
              muted
              trimBefore={trimBefore * 60}
              playbackRate={playbackRate}
              style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: pos }}
            />
          </Loop>
        ) : (
          <Img
            src={asset(src)}
            style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: pos }}
          />
        )}
      </div>
      <div style={{ position: "absolute", inset: 0, background: DARKEN }} />
      {/* navy grade + vignette so text always clears */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, rgba(11,31,75,0.5) 0%, rgba(4,12,28,0.1) 34%, rgba(4,12,28,0.72) 100%)",
        }}
      />
    </div>
  );
};
