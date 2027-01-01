import { Loop, OffthreadVideo, Sequence, interpolate, useCurrentFrame } from "remotion";
import { BRAND_SPACE, Brand, FPS, SAFE, Sfx, Voice, beatmap, videoAsset } from "../../kit";
import { BODY, CARD, INK, PAPER, RAIL_X, RANKS, SLUG, clamp, oswald, prog } from "./theme";
import { buildCuts, type Backdrop, type SceneId, SCENES, type SubShot } from "./plan";
import { View, type Look } from "./views";
import facts from "./facts.json";
import beatmapJson from "./beatmap.json";

const MAP = beatmap(beatmapJson);
const REPO = facts.repos[0];

const Star: React.FC<{ size: number; color: string }> = ({ size, color }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" style={{ flexShrink: 0 }}>
    <path d="M12 2.2 L15.1 8.6 L22 9.6 L17 14.5 L18.2 21.4 L12 18.1 L5.8 21.4 L7 14.5 L2 9.6 L8.9 8.6 Z" fill={color} />
  </svg>
);

export const LogoCard: React.FC<{ accent: string; gold?: boolean; pop: number }> = ({ accent, gold, pop }) => (
  <div
    style={{
      position: "absolute",
      left: CARD.left,
      top: CARD.top,
      width: CARD.width,
      height: CARD.height,
      boxSizing: "border-box",
      background: gold ? "#FFF6D6" : PAPER,
      border: gold ? `6px solid ${accent}` : "3px solid #1A1A1C",
      borderRadius: 24,
      display: "flex",
      alignItems: "center",
      gap: 20,
      padding: "0 22px 0 16px",
      boxShadow: gold ? `0 12px 0 ${accent}` : "0 10px 0 rgba(0,0,0,0.4)",
      opacity: pop,
      translate: `${(1 - pop) * -60}px 0px`,
    }}
  >
    <img
      src={videoAsset(SLUG, REPO.avatar)}
      style={{
        width: 106,
        height: 106,
        borderRadius: 16,
        objectFit: "cover",
        border: "3px solid #111113",
        boxSizing: "border-box",
        flexShrink: 0,
        background: "#fff",
      }}
    />
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", gap: 2, minWidth: 0 }}>
      <div style={{ fontFamily: "'Anton',sans-serif", fontSize: 60, lineHeight: 1.05, color: INK }}>{REPO.name}</div>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <Star size={40} color={gold ? "#E0A100" : accent} />
        <span
          style={{
            fontFamily: "'Anton',sans-serif",
            fontSize: 46,
            lineHeight: 1.1,
            color: INK,
            fontVariantNumeric: "tabular-nums",
          }}
        >
          {REPO.stars}
        </span>
        <span style={{ fontFamily: oswald, fontWeight: 600, fontSize: 36, color: "#4B4B50", marginLeft: 6 }}>
          {REPO.language} · {REPO.license}
        </span>
      </div>
    </div>
  </div>
);

const Rail: React.FC<{ current: number; accent: string; outro?: boolean }> = ({ current, accent, outro }) => {
  const f = useCurrentFrame();
  const ranks = [5, 4, 3, 2, 1];
  return (
    <div
      style={{
        position: "absolute",
        left: RAIL_X,
        top: SAFE.top,
        height: 1920 - SAFE.top - SAFE.bottom,
        width: 64,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 44,
      }}
    >
      <div style={{ position: "absolute", width: 4, height: 356, background: "rgba(245,245,242,0.16)", borderRadius: 2 }} />
      {ranks.map((r, i) => {
        const p = prog(f, 6 + i * 4, 12);
        const active = r === current;
        const done = outro || r > current;
        const size = active ? 54 : 40;
        return (
          <div
            key={r}
            style={{
              width: 64,
              height: 54,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              position: "relative",
              opacity: p,
              scale: 0.75 + 0.25 * p,
            }}
          >
            <div
              style={{
                width: size,
                height: size,
                borderRadius: size / 2,
                boxSizing: "border-box",
                background: active || done ? (active ? accent : "rgba(245,245,242,0.55)") : "rgba(10,10,12,0.6)",
                border: active ? `6px solid ${PAPER}` : done ? "none" : "5px solid rgba(245,245,242,0.34)",
                boxShadow: active ? `0 0 0 8px ${accent}44, 0 0 28px ${accent}99` : undefined,
              }}
            />
          </div>
        );
      })}
    </div>
  );
};

const Watermark: React.FC<{ rank: number; accent: string; intro?: boolean }> = ({ rank, accent, intro }) => {
  const f = useCurrentFrame();
  const p = prog(f, 0, 20);
  const settle = intro ? 1 : prog(f, 24, 20);
  const wm = intro ? 1 : rank === 1 ? 0.34 : 0.15;
  const opacity = interpolate(settle, [0, 1], [0.96, wm]);
  const scale = intro ? 1 : interpolate(settle, [0, 1], [1, 0.93]) * (2.4 - 1.4 * p);
  const shake = intro || f > 16 ? 0 : Math.sin(f * 2.6) * 16 * (1 - f / 16);
  const size = rank === 1 ? 800 : 760;
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        top: SAFE.top - 10,
        height: 1920 - SAFE.top - SAFE.bottom + 20,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          fontFamily: "'Anton',sans-serif",
          fontSize: size,
          lineHeight: 0.86,
          color: accent,
          opacity,
          scale,
          translate: `${shake}px 46px`,
          whiteSpace: "nowrap",
          letterSpacing: -8,
        }}
      >
        #{rank}
      </div>
    </div>
  );
};

const BackdropLayer: React.FC<{ bg: Backdrop }> = ({ bg }) => {
  const from = bg.from ?? 0;
  const loopLen = Math.max(30, Math.round(bg.dur * FPS) - from - 8);
  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
      <Loop durationInFrames={loopLen}>
        <OffthreadVideo
          src={videoAsset(SLUG, bg.src)}
          muted
          trimBefore={from}
          style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: bg.pos ?? "50% 50%" }}
        />
      </Loop>
      <div style={{ position: "absolute", inset: 0, background: `rgba(8,7,7,${bg.dim ?? 0.74})` }} />
    </div>
  );
};

// Renders one scene's sub-shots inside a body box positioned at `top`. The
// `bg` layer goes under the rank numeral, the `content` layer over it.
export const SceneShots: React.FC<{
  sceneId: SceneId;
  sceneLocal: number;
  sceneGlobal: number;
  sceneLen: number;
  look: Look;
  boxTop: number;
  boxHeight: number;
  layer: "bg" | "content";
}> = ({ sceneId, sceneLocal, sceneGlobal, sceneLen, look, boxTop, boxHeight, layer }) => {
  const cuts: SubShot[] = buildCuts(SCENES[sceneId], sceneGlobal, sceneLen, MAP.beats);
  return (
    <>
      {cuts.map((c, i) => {
        if (layer === "bg" && !c.shot.bg) return null;
        return (
          <Sequence key={i} from={c.from - sceneGlobal} durationInFrames={c.to - c.from} layout="none">
            {layer === "bg" ? (
              <BackdropLayer bg={c.shot.bg!} />
            ) : (
              <div style={{ position: "absolute", left: BODY.left, top: boxTop, width: BODY.width, height: boxHeight }}>
                <View spec={c.shot.v} look={look} />
              </div>
            )}
          </Sequence>
        );
      })}
    </>
  );
};

// A rank group: persistent watermark numeral, logo card, five-dot rail and a
// fast-cut run of sub-shots.
export const RankStage: React.FC<{
  rank: number;
  span: number;
  scenes: { id: SceneId; local: number; global: number; len: number; voices?: { id: string; at: number }[] }[];
  outro?: boolean;
}> = ({ rank, span, scenes, outro }) => {
  const f = useCurrentFrame();
  const look0 = RANKS[rank];
  const look: Look = { accent: look0.accent, soft: look0.soft, gold: rank === 1 };
  const cardPop = outro ? 1 : prog(f, 2, 14);
  const flash = rank === 1 && !outro ? interpolate(f, [0, 16], [0.9, 0], clamp) : 0;
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        background: `radial-gradient(circle at 52% 60%, ${look0.glow} 0%, ${look0.bg} 64%)`,
      }}
    >
      {scenes.map((sc) => (
        <Sequence key={`bg-${sc.id}`} from={sc.local} durationInFrames={sc.len} layout="none">
          <SceneShots sceneId={sc.id} sceneLocal={sc.local} sceneGlobal={sc.global} sceneLen={sc.len} look={look} boxTop={BODY.top} boxHeight={BODY.height} layer="bg" />
        </Sequence>
      ))}
      {outro ? (
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: SAFE.top - 10,
            height: 1920 - SAFE.top - SAFE.bottom + 20,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div style={{ fontFamily: "'Anton',sans-serif", fontSize: 800, lineHeight: 0.86, color: "#B87C0E", opacity: 0.3, translate: "0px 46px" }}>#1</div>
        </div>
      ) : (
        <Watermark rank={rank} accent={rank === 1 ? "#B87C0E" : look0.accent} />
      )}
      {scenes.map((sc) => (
        <Sequence key={`ct-${sc.id}`} from={sc.local} durationInFrames={sc.len} layout="none">
          <SceneShots sceneId={sc.id} sceneLocal={sc.local} sceneGlobal={sc.global} sceneLen={sc.len} look={look} boxTop={BODY.top} boxHeight={BODY.height} layer="content" />
        </Sequence>
      ))}
      <LogoCard accent={look0.accent} gold={rank === 1} pop={cardPop} />
      <Rail current={rank} accent={look0.accent} outro={outro} />
      {scenes.flatMap((sc) =>
        (sc.voices ?? []).map((v) => (
          <Sequence key={v.id} from={v.at} durationInFrames={Math.min(span - v.at, 3600)} layout="none">
            <Voice slug={SLUG} id={v.id} />
          </Sequence>
        )),
      )}
      {flash > 0 ? <div style={{ position: "absolute", inset: 0, background: "#FFE9A0", opacity: flash, pointerEvents: "none" }} /> : null}
      <Sfx id="whoosh" volume={0.2} />
      {outro ? null : <Sfx id="thud" volume={0.45} />}
      {rank === 1 && !outro ? <Sfx id="ding" at={2} volume={0.32} /> : null}
    </div>
  );
};

// Opening shot: Brand lockup, rail, TOP 5 slam, then the hook stats; the logo
// card pops in under the lockup from the second sub-shot.
export const IntroStage: React.FC<{
  span: number;
  sceneLen: number;
}> = ({ span, sceneLen }) => {
  const f = useCurrentFrame();
  const look0 = RANKS[5];
  const look: Look = { accent: look0.accent, soft: look0.soft };
  const cuts = buildCuts(SCENES.s1, 0, sceneLen, MAP.beats);
  const cardAt = cuts[1]?.from ?? 60;
  const cardPop = prog(f, cardAt, 14);
  const cardTop = SAFE.top + BRAND_SPACE + 6;
  const bodyTop = cardTop + CARD.height + 26;
  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", background: `radial-gradient(circle at 50% 58%, ${look0.glow} 0%, ${look0.bg} 66%)` }}>
      {cuts.map((c, i) =>
        c.shot.bg ? (
          <Sequence key={`bg-${i}`} from={c.from} durationInFrames={c.to - c.from} layout="none">
            <BackdropLayer bg={c.shot.bg} />
          </Sequence>
        ) : null,
      )}
      {cuts.map((c, i) => (
        <Sequence key={`ct-${i}`} from={c.from} durationInFrames={c.to - c.from} layout="none">
          <div style={{ position: "absolute", left: BODY.left, top: bodyTop, width: BODY.width, height: 1920 - 480 - bodyTop }}>
            <View spec={c.shot.v} look={look} />
          </div>
        </Sequence>
      ))}
      <div style={{ opacity: cardPop }}>
        <div style={{ position: "absolute", left: 0, top: cardTop - CARD.top, width: 1080, height: 1920 }}>
          <LogoCard accent={look0.accent} pop={cardPop} />
        </div>
      </div>
      <Rail current={-1} accent={look0.accent} />
      <Brand />
      <Sequence from={0} durationInFrames={Math.min(span, 3600)} layout="none">
        <Voice slug={SLUG} id="s1" />
      </Sequence>
      <Sfx id="whoosh" volume={0.22} />
      <Sfx id="thud" volume={0.5} />
      <Sfx id="pop" at={cardAt} volume={0.26} />
    </div>
  );
};
