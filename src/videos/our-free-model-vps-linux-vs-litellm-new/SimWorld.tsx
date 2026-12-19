import type { ReactNode } from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  Loop,
  OffthreadVideo,
  useCurrentFrame,
} from "remotion";
import { hit, SAFE, sectionAt, videoAsset } from "../../kit";
import {
  cameraShake,
  displayFont,
  isVoiceActive,
  MAP,
  MOOD_PALETTE,
  SLUG,
  type SimMood,
} from "./theme";

export type WorldMedia =
  | {
      kind: "video";
      file: string;
      /** Loop duration in frames when clip is shorter than its shot. */
      loopFrames?: number;
      /** Optional trimBefore in frames. */
      trimBefore?: number;
      objectPosition?: string;
      credit: string;
    }
  | {
      kind: "image";
      file: string;
      objectPosition?: string;
      credit: string;
    };

type SimWorldProps = {
  media: WorldMedia;
  mood: SimMood;
  globalStart: number;
  /** Camera shake amplitude in px (grows with speed / failure). */
  shake?: number;
  /** Subtle continuous drift zoom over the shot (e.g. 0.08). */
  zoomDrift?: number;
  /** Extra brightness / contrast boost (e.g. during build-up to drop). */
  contrastBoost?: number;
  /** Extra flash opacity (0..1) on big impacts. */
  flashOpacity?: number;
  flashColor?: string;
  /** Hide credit during full-bleed chapter cards. */
  hideCredit?: boolean;
  /** Place credit cleanly inside SAFE without colliding with Brand or headlines. */
  creditPosition?: "top-left" | "top-right" | "bottom-left";
  children: ReactNode;
};

// Full-bleed continuously moving cinematic world with colour grade, vignette,
// beat-synced background pump, deterministic camera shake, and imagery credit.
export const SimWorld: React.FC<SimWorldProps> = ({
  media,
  mood,
  globalStart,
  shake = 2.5,
  zoomDrift = 0.09,
  contrastBoost = 0,
  flashOpacity = 0,
  flashColor = "#FFFFFF",
  hideCredit = false,
  creditPosition = "top-left",
  children,
}) => {
  const localFrame = useCurrentFrame();
  const globalFrame = globalStart + localFrame;
  const pal = MOOD_PALETTE[mood];

  // DJ-cut energy-aware pump on the background layer ONLY (never on text).
  const sec = sectionAt(MAP, globalFrame);
  const voiceDuck = isVoiceActive(globalFrame) ? 0.5 : 1;
  const beatPump =
    sec.energy > 0.6
      ? (0.024 * hit(MAP.beats, globalFrame, 10) +
          0.028 * hit(MAP.downbeats, globalFrame, 12)) *
        voiceDuck
      : sec.energy > 0.35
        ? 0.022 * hit(MAP.downbeats, globalFrame, 12) * voiceDuck
        : 0;

  // Continuous forward immersion drift so the world never sits still.
  const driftScale =
    1.04 +
    interpolate(localFrame, [0, 600], [0, zoomDrift], {
      extrapolateRight: "clamp",
    });
  const driftY = interpolate(localFrame, [0, 600], [0, -18], {
    extrapolateRight: "clamp",
  });

  const { x: sx, y: sy, rot } = cameraShake(globalFrame, shake);
  const bgScale = driftScale + beatPump;

  const mediaStyle = {
    width: "100%",
    height: "100%",
    objectFit: "cover" as const,
    objectPosition: media.objectPosition ?? "50% 50%",
  };

  const mediaNode =
    media.kind === "video" ? (
      media.loopFrames ? (
        <Loop durationInFrames={media.loopFrames}>
          <OffthreadVideo
            src={videoAsset(SLUG, media.file)}
            muted
            trimBefore={media.trimBefore}
            style={mediaStyle}
          />
        </Loop>
      ) : (
        <OffthreadVideo
          src={videoAsset(SLUG, media.file)}
          muted
          trimBefore={media.trimBefore}
          style={mediaStyle}
        />
      )
    ) : (
      <Img src={videoAsset(SLUG, media.file)} style={mediaStyle} />
    );

  return (
    <AbsoluteFill style={{ backgroundColor: pal.bg, overflow: "hidden" }}>
      {/* Moving full-bleed background world */}
      <AbsoluteFill
        style={{
          transform: `translate3d(${sx.toFixed(2)}px, ${(sy + driftY).toFixed(2)}px, 0) scale(${bgScale.toFixed(4)}) rotate(${rot.toFixed(3)}deg)`,
          filter:
            contrastBoost > 0.01
              ? `contrast(${(1 + contrastBoost).toFixed(3)}) saturate(${(1.05 + contrastBoost * 0.35).toFixed(3)})`
              : "saturate(1.06)",
        }}
      >
        {mediaNode}
      </AbsoluteFill>

      {/* Atmospheric colour shift wash (thin blue → warm haze → crimson alert) */}
      <AbsoluteFill
        style={{
          background: `linear-gradient(180deg, ${pal.tintTop} 0%, rgba(4, 7, 14, 0.38) 46%, ${pal.tintBottom} 100%)`,
        }}
      />

      {/* Deep cinematic vignette framing the viewer's eyes */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse 84% 72% at 50% 46%, rgba(0,0,0,0) 36%, rgba(0,0,0,0.62) 100%)",
        }}
      />

      {/* Safe-area content layer with gentle counter-damped parallax */}
      <AbsoluteFill
        style={{
          padding: `${SAFE.top}px ${SAFE.right}px ${SAFE.bottom}px ${SAFE.left}px`,
          transform: `translate3d(${(sx * 0.28).toFixed(2)}px, ${(sy * 0.28).toFixed(2)}px, 0)`,
        }}
      >
        {children}
      </AbsoluteFill>

      {/* Subtle per-clip imagery credit inside SAFE (changes per clip, >=34px) */}
      {!hideCredit && (
        <div
          style={{
            position: "absolute",
            ...(creditPosition === "top-right"
              ? { top: SAFE.top + 8, right: SAFE.right, textAlign: "right" as const }
              : creditPosition === "top-left"
                ? { top: SAFE.top, left: SAFE.left }
                : { bottom: SAFE.bottom + 4, left: SAFE.left }),
            fontFamily: displayFont,
            fontSize: 34,
            fontWeight: 500,
            color: "rgba(255, 255, 255, 0.44)",
            letterSpacing: "0.02em",
            pointerEvents: "none",
          }}
        >
          {media.credit}
        </div>
      )}

      {/* Impact flash overlay (0 before trigger, never static white) */}
      {flashOpacity > 0.005 && (
        <AbsoluteFill
          style={{
            backgroundColor: flashColor,
            opacity: flashOpacity,
            pointerEvents: "none",
          }}
        />
      )}
    </AbsoluteFill>
  );
};
