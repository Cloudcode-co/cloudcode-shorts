import { OffthreadVideo } from "remotion";
import { CONTENT_W, videoAsset } from "../../kit";
import { C } from "./palette";
import { SLUG } from "./palette";

// A real stock clip shown on a gold-framed "video wall" inside the set. The
// clip sets the scene (a desk, a server room, a laptop) while text sits around
// it; it is never proof of a fact.
export const FootageScreen: React.FC<{
  file: string;
  height?: number;
  objectPosition?: string;
  trimBefore?: number;
  dim?: number;
}> = ({ file, height = 480, objectPosition = "50% 50%", trimBefore = 0, dim = 0.25 }) => {
  return (
    <div
      style={{
        position: "relative",
        width: CONTENT_W,
        height,
        borderRadius: 26,
        overflow: "hidden",
        border: `3px solid ${C.gold}`,
        boxShadow: `0 8px 0 rgba(10,5,30,0.45), 0 0 0 8px rgba(138,92,240,0.22)`,
        background: "#000",
      }}
    >
      <OffthreadVideo
        src={videoAsset(SLUG, file)}
        muted
        trimBefore={trimBefore}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition,
          opacity: 1 - dim,
        }}
      />
      {/* Cool vignette so the clip reads as a stage screen, not a raw file. */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, rgba(20,10,46,0.18) 0%, rgba(20,10,46,0) 30%, rgba(20,10,46,0) 70%, rgba(20,10,46,0.35) 100%)",
        }}
      />
    </div>
  );
};
