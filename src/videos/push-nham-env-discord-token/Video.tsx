// Group chat: the whole story lives in one Discord thread. The script's lines
// arrive as bubbles, the cat memes answer as sticker messages, `git add .` and
// `git push` are pasted code blocks, and the hijacked bot takes the thread at
// the drop. Typing indicators carry the beats between messages.
import { AbsoluteFill, useCurrentFrame } from "remotion";
import {
  Brand,
  Music,
  Sfx,
  TikTokGuide,
  type VideoDef,
  type VideoProps,
} from "../../kit";
import {
  ChatStage,
  DROP,
  MESSAGES,
  MORNING,
  OFFLINE,
  REACTIONS,
  S2,
  S3,
  SLUG,
  TOTAL,
  TYPING,
} from "./chat";

const BubbleSounds: React.FC = () => (
  <>
    {MESSAGES.map((m) => (
      <Sfx
        key={m.id}
        id={m.kind === "code" ? "pixel" : m.kind === "sticker" ? "pop" : m.from === "them" ? "ding" : "pop"}
        at={m.at}
        volume={m.kind === "sticker" ? 0.31 : m.kind === "code" ? 0.2 : m.from === "them" ? 0.26 : 0.19}
      />
    ))}
  </>
);

const TypingSounds: React.FC = () => (
  <>
    {TYPING.map((t) => (
      <Sfx key={t.from} id="typing" at={t.from} frames={22} volume={0.08} />
    ))}
  </>
);

const GroupChat: React.FC<VideoProps> = ({ guide }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ backgroundColor: "#0B0C10" }}>
      <ChatStage />
      {f < S2 && <Brand />}

      {/* the chat itself */}
      <BubbleSounds />
      <TypingSounds />

      {/* scene cuts and the drop */}
      <Sfx id="thud" at={0} volume={0.4} />
      <Sfx id="whoosh" at={S2} volume={0.28} />
      <Sfx id="whoosh" at={S3} volume={0.3} />
      <Sfx id="whoosh" at={768} volume={0.18} />
      <Sfx id="thud" at={DROP} volume={0.6} />
      <Sfx id="pixel" at={DROP + 2} volume={0.32} />
      <Sfx id="pixel" at={978} volume={0.22} />
      <Sfx id="whoosh" at={MORNING} volume={0.26} />
      <Sfx id="pixel" at={OFFLINE} volume={0.16} />
      {REACTIONS.map((r) => (
        <Sfx key={r.after} id="pop" at={r.at} volume={0.22} />
      ))}

      <Music slug={SLUG} total={TOTAL} voiceRanges={[]} level={0.55} />

      {guide && (
        <div style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 100 }}>
          <TikTokGuide />
        </div>
      )}
    </AbsoluteFill>
  );
};

export const video: VideoDef = {
  id: SLUG,
  component: GroupChat,
  durationInFrames: TOTAL,
};
