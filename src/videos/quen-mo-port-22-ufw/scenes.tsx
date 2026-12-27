import type { CSSProperties } from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import {
  BRAND_SPACE,
  Brand,
  CONTENT_W,
  Meme,
  MemeCaption,
  SAFE,
  Sfx,
  TYPE_DELAY,
  Terminal,
  buildUp,
  display,
  easeOut,
  hit,
  mono,
  sans,
  typingFrames,
} from "../../kit";
import {
  Backdrop,
  BrandAvatar,
  ChatBubble,
  LockIcon,
  RefreshIcon,
  SendIcon,
  ShieldIcon,
  TypingBubble,
} from "./chatUi";
import {
  HEADLINES,
  MAP,
  MEMES,
  PALETTE,
  S1_START,
  S2_START,
  S3_START,
  S4_START,
  S5_START,
  SLUG,
} from "./data";

const SAFE_BOX: CSSProperties = {
  position: "absolute",
  top: SAFE.top,
  left: SAFE.left,
  width: CONTENT_W,
  height: 1920 - SAFE.top - SAFE.bottom,
  paddingTop: 12,
  paddingBottom: 28,
  display: "flex",
  flexDirection: "column",
  justifyContent: "space-between",
  boxSizing: "border-box",
};

const CAPTION_STYLE: CSSProperties = {
  position: "relative",
  width: "100%",
  left: 0,
  top: 0,
};

// ------------------------------------------------------------------ Scene 1: Hook (0..288)
// Group chat opens at 01:00 below <Brand />. Bubble + typing indicator + cat typing sticker.
export const Scene1Hook: React.FC = () => {
  const local = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerIn = interpolate(local, [0, 14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });

  // Cat typing sticker pops in on downbeat f=77 (1.277s).
  const catAt = 77;
  const catSpring = spring({
    frame: Math.max(0, local - catAt),
    fps,
    config: { damping: 18, stiffness: 220, mass: 0.8 },
  });
  const catScale = local < catAt ? 0.96 : 0.96 + 0.04 * catSpring;
  const catOpacity = local < catAt ? 0 : interpolate(local - catAt, [0, 6], [0, 1], { extrapolateRight: "clamp" });

  // Subtle caption entrance at start.
  const capIn = interpolate(local, [4, 19], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });

  return (
    <AbsoluteFill>
      <Backdrop sceneStart={S1_START} mood="calm" />
      <Brand />

      <Sfx id="pop" at={14} volume={0.22} />
      <Sfx id="pop" at={catAt} volume={0.26} />
      <Sfx id="typing" at={175} frames={55} volume={0.18} />

      <div
        style={{
          ...SAFE_BOX,
          top: SAFE.top + BRAND_SPACE,
          height: 1920 - SAFE.top - SAFE.bottom - BRAND_SPACE,
          paddingTop: 4,
        }}
      >
        {/* Group chat header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "16px 24px",
            borderRadius: 24,
            backgroundColor: PALETTE.surface,
            border: `1.5px solid ${PALETTE.borderLight}`,
            opacity: headerIn,
            transform: `translateY(${(1 - headerIn) * 12}px)`,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{ display: "flex", alignItems: "center" }}>
              <BrandAvatar kind="linux" size={56} />
              <div style={{ marginLeft: -16 }}>
                <BrandAvatar kind="ubuntu" size={56} />
              </div>
            </div>
            <div
              style={{
                fontFamily: display,
                fontWeight: 700,
                fontSize: 40,
                color: PALETTE.text,
                letterSpacing: "-0.01em",
              }}
            >
              Nhóm VPS
            </div>
          </div>
          <div
            style={{
              fontFamily: mono,
              fontWeight: 700,
              fontSize: 36,
              color: PALETTE.emerald,
              fontVariantNumeric: "tabular-nums",
            }}
          >
            01:00
          </div>
        </div>

        {/* Thread messages building up in place */}
        <div style={{ display: "flex", flexDirection: "column", gap: 20, flex: 1, justifyContent: "center" }}>
          <ChatBubble from="me" delay={14} avatar="linux" time="01:00" check="double">
            <div style={{ fontSize: 42, fontWeight: 700, lineHeight: 1.32, textWrap: "pretty" }}>
              Bật firewall cho con VPS mới
            </div>
          </ChatBubble>

          {/* Typing dots before cat sticker arrives */}
          <TypingBubble from="them" avatar="ubuntu" start={44} end={catAt} dotColor={PALETTE.ubuntu} />

          {/* Cat typing sticker message — transparent sticker breathing freely */}
          {local >= catAt && (
            <div
              style={{
                display: "flex",
                alignItems: "flex-end",
                gap: 16,
                opacity: catOpacity,
                transform: `translateY(${(1 - catSpring) * 12}px) scale(${catScale})`,
                transformOrigin: "left bottom",
              }}
            >
              <BrandAvatar kind="ubuntu" size={58} />
              <div
                style={{
                  position: "relative",
                  width: 540,
                  height: Math.round((540 * MEMES.s1.height) / MEMES.s1.width),
                }}
              >
                <Meme
                  slug={SLUG}
                  file={MEMES.s1.file}
                  width={MEMES.s1.width}
                  height={MEMES.s1.height}
                  style={{ position: "relative", width: "100%", height: "100%" }}
                />
              </div>
            </div>
          )}

          {/* Dev typing next command at end of scene */}
          <div style={{ minHeight: 74, display: "flex", justifyContent: "flex-end" }}>
            <TypingBubble from="me" avatar="bash" start={168} dotColor={PALETTE.emerald} />
          </div>
        </div>

        {/* Exact headline meme caption */}
        <div style={{ opacity: capIn, transform: `translateY(${(1 - capIn) * 12}px)` }}>
          <MemeCaption text={HEADLINES.s1} size={56} style={CAPTION_STYLE} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------------ Scene 2: Build (288..576)
// Caption TOP, pasted terminal code block CENTER, Enter SLAM on DROP (global 510 = local 222),
// vibing cat reaction BELOW.
export const Scene2Build: React.FC = () => {
  const local = useCurrentFrame();
  const global = local + S2_START;
  const { fps } = useVideoConfig();

  const cmds = ["ufw enable"];
  const typeDur = typingFrames(cmds);
  const dropLocal = 222; // global 510 = exact beatmap drop!
  const rise = buildUp(MAP, global, 6);

  // One-off flash guarded with local < dropLocal ? 0
  const dropFlash =
    local < dropLocal
      ? 0
      : interpolate(local - dropLocal, [0, 18], [0.42, 0], { extrapolateRight: "clamp" });

  // Enter button tactile press (scale 0.96 -> 1) right on the drop.
  const enterPress =
    local < dropLocal
      ? 1
      : interpolate(local - dropLocal, [0, 4, 14], [0.96, 0.96, 1], { extrapolateRight: "clamp" });

  // Vibing cat pops on downbeat global 366 (local 78) and pumps on beats.
  const catAt = 78;
  const catSpring = spring({
    frame: Math.max(0, local - catAt),
    fps,
    config: { damping: 16, stiffness: 210, mass: 0.8 },
  });
  const beatBounce = local >= catAt ? hit(MAP.beats, global, 10) : 0;
  const dropKick = local >= dropLocal ? hit([dropLocal], local, 16) : 0;

  return (
    <AbsoluteFill>
      <Backdrop sceneStart={S2_START} mood="build" extraZoom={rise * 0.05} />

      <Sfx id="typing" at={TYPE_DELAY} frames={Math.max(18, typeDur * 2)} volume={0.28} />
      <Sfx id="pop" at={catAt} volume={0.25} />
      <Sfx id="thud" at={dropLocal} volume={0.34} />
      <Sfx id="ding" at={dropLocal + 4} volume={0.26} />

      <div style={SAFE_BOX}>
        {/* Top caption */}
        <MemeCaption text={HEADLINES.s2} size={58} style={CAPTION_STYLE} />

        {/* Pasted terminal command bubble */}
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <ChatBubble from="me" delay={4} avatar="bash">
            <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              <Terminal
                cmds={cmds}
                width={610}
                fontSize={44}
                minHeight={122}
                bg="#091114"
                fg={PALETTE.text}
                accent={PALETTE.emerald}
              />
              {/* Bottom send/Enter bar inside the pasted command bubble */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  paddingTop: 6,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                    fontSize: 36,
                    fontWeight: 600,
                    color: local >= dropLocal ? PALETTE.emerald : PALETTE.textMuted,
                    fontVariantNumeric: "tabular-nums",
                  }}
                >
                  <ShieldIcon color={local >= dropLocal ? PALETTE.emerald : PALETTE.textMuted} size={38} />
                  <span>{local >= dropLocal ? "Đã gửi 01:01" : "01:01"}</span>
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                    padding: "10px 26px",
                    borderRadius: 16,
                    backgroundColor: local >= dropLocal ? PALETTE.emerald : "rgba(56, 229, 157, 0.16)",
                    border: `2px solid ${PALETTE.emerald}`,
                    color: local >= dropLocal ? "#061510" : PALETTE.emerald,
                    fontFamily: mono,
                    fontWeight: 700,
                    fontSize: 36,
                    transform: `scale(${enterPress})`,
                  }}
                >
                  <span>Enter</span>
                  <SendIcon color={local >= dropLocal ? "#061510" : PALETTE.emerald} size={30} />
                </div>
              </div>
            </div>
          </ChatBubble>
        </div>

        {/* Lower vibing cat reaction in chat */}
        <div
          style={{
            height: 460,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <TypingBubble from="them" avatar="ubuntu" start={28} end={catAt} dotColor={PALETTE.emerald} />

          {local >= catAt && (
            <div
              style={{
                display: "flex",
                alignItems: "flex-end",
                gap: 16,
                opacity: interpolate(local - catAt, [0, 5], [0, 1], { extrapolateRight: "clamp" }),
                transform: `translateY(${(1 - catSpring) * 12 - beatBounce * 8}px) scale(${0.96 + 0.04 * catSpring + dropKick * 0.06})`,
              }}
            >
              <BrandAvatar kind="ubuntu" size={64} ring={PALETTE.emerald} />
              <div
                style={{
                  position: "relative",
                  width: 430,
                  height: 430,
                }}
              >
                <Meme
                  slug={SLUG}
                  file={MEMES.s2.file}
                  width={MEMES.s2.width}
                  height={MEMES.s2.height}
                  style={{ position: "relative", width: "100%", height: "100%" }}
                />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Subtle emerald flash strictly on dropLocal */}
      {dropFlash > 0 && (
        <AbsoluteFill
          style={{
            backgroundColor: PALETTE.emerald,
            opacity: dropFlash,
            pointerEvents: "none",
          }}
        />
      )}
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------------ Scene 3: Reveal (576..864)
// Frozen terminal cursor + unanswered messages TOP, wide-eyed confused cat CENTER, caption BOTTOM.
export const Scene3Reveal: React.FC = () => {
  const local = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Cursor blinks before downbeat global 653 (local 77), then FREEZES solid forever.
  const freezeAt = 77;
  const isFrozen = local >= freezeAt;
  const cursorVisible = isFrozen ? true : Math.floor(local / 14) % 2 === 0;

  const catSpring = spring({
    frame: Math.max(0, local - freezeAt),
    fps,
    config: { damping: 20, stiffness: 190, mass: 0.9 },
  });
  const catZoom = isFrozen
    ? interpolate(local - freezeAt, [0, 210], [1, 1.06], { extrapolateRight: "clamp" })
    : 1;

  return (
    <AbsoluteFill>
      <Backdrop sceneStart={S3_START} mood="freeze" />

      <Sfx id="thud" at={freezeAt} volume={0.3} />
      <Sfx id="pop" at={148} volume={0.22} />
      <Sfx id="pop" at={221} volume={0.24} />

      <div style={SAFE_BOX}>
        {/* Top: frozen terminal thread + stuck outgoing checks */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div
            style={{
              backgroundColor: "rgba(10, 15, 22, 0.94)",
              border: `2px solid ${isFrozen ? "rgba(255, 184, 77, 0.45)" : PALETTE.borderLight}`,
              borderRadius: 26,
              padding: "24px 28px",
              boxShadow: "0 14px 36px rgba(0, 0, 0, 0.45)",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: 16,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <BrandAvatar kind="bash" size={48} />
                <span style={{ fontFamily: sans, fontWeight: 700, fontSize: 36, color: PALETTE.textMuted }}>
                  Terminal SSH
                </span>
              </div>
              <span
                style={{
                  fontFamily: sans,
                  fontWeight: 700,
                  fontSize: 36,
                  color: isFrozen ? PALETTE.amber : PALETTE.emerald,
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                {isFrozen ? "Đứng im" : "01:02"}
              </span>
            </div>

            <div
              style={{
                fontFamily: mono,
                fontSize: 42,
                lineHeight: 1.4,
                color: PALETTE.text,
                whiteSpace: "pre",
              }}
            >
              <span style={{ color: isFrozen ? PALETTE.amber : PALETTE.emerald }}>$ </span>
              ufw enable
              <span
                style={{
                  display: "inline-block",
                  width: 24,
                  height: 44,
                  marginLeft: 10,
                  verticalAlign: "-6px",
                  backgroundColor: cursorVisible
                    ? isFrozen
                      ? PALETTE.amber
                      : PALETTE.emerald
                    : "transparent",
                }}
              />
            </div>
          </div>

          {/* Unanswered outgoing ping bubbles */}
          <div style={{ display: "flex", justifyContent: "flex-end", gap: 16, minHeight: 108 }}>
            <ChatBubble from="me" delay={148} check="single" time="01:02">
              <div style={{ fontSize: 40, fontWeight: 700 }}>alo?</div>
            </ChatBubble>
            <ChatBubble from="me" delay={221} check="single" time="01:03">
              <div style={{ fontSize: 40, fontWeight: 700 }}>???</div>
            </ChatBubble>
          </div>
        </div>

        {/* Center: big confused wide-eyed cat staring — unsliced transparent sticker */}
        <div
          style={{
            height: 450,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {isFrozen && (
            <div
              style={{
                position: "relative",
                width: 440,
                height: 440,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                opacity: interpolate(local - freezeAt, [0, 6], [0, 1], { extrapolateRight: "clamp" }),
                transform: `scale(${(0.96 + 0.04 * catSpring) * catZoom})`,
              }}
            >
              <div
                style={{
                  position: "absolute",
                  inset: 14,
                  borderRadius: 999,
                  background: "radial-gradient(circle, rgba(255,184,77,0.14) 0%, rgba(12,18,28,0) 72%)",
                  pointerEvents: "none",
                }}
              />
              <Meme
                slug={SLUG}
                file={MEMES.s3.file}
                width={MEMES.s3.width}
                height={MEMES.s3.height}
                style={{ position: "relative", width: "100%", height: "100%" }}
              />
            </div>
          )}
        </div>

        {/* Bottom exact meme caption — keep "con trỏ" and "đứng im" together by meaning */}
        <MemeCaption
          text={HEADLINES.s3.replace("con trỏ", "con\u00A0trỏ").replace("đứng im", "đứng\u00A0im")}
          size={54}
          style={CAPTION_STYLE}
        />
      </div>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------------ Scene 4: Panic (864..1152)
// Caption TOP, crimson PORT 22 locked alert card CENTER, panicked Simon's Cat LOWER.
export const Scene4Panic: React.FC = () => {
  const local = useCurrentFrame();
  const global = local + S4_START;
  const { fps } = useVideoConfig();

  const alertAt = 10;
  const catAt = 78; // global 942 = exact downbeat!

  const catSpring = spring({
    frame: Math.max(0, local - catAt),
    fps,
    config: { damping: 14, stiffness: 240, mass: 0.75 },
  });

  // High-energy beat pulse on cat only (text stays rock solid).
  const beatKick = local >= catAt ? hit(MAP.beats, global, 8) : 0;
  const shakeX = local >= catAt ? Math.sin(local * 1.9) * 6 * beatKick : 0;

  // Crimson lock flash guarded at alertAt.
  const alertFlash =
    local < alertAt
      ? 0
      : interpolate(local - alertAt, [0, 16], [0.35, 0], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill>
      <Backdrop sceneStart={S4_START} mood="panic" />

      <Sfx id="thud" at={alertAt} volume={0.36} />
      <Sfx id="pop" at={catAt} volume={0.28} />

      <div style={SAFE_BOX}>
        {/* Top caption */}
        <MemeCaption text={HEADLINES.s4} size={58} style={CAPTION_STYLE} />

        {/* Center: PORT 22 Firewall Lock Alert Bubble */}
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <ChatBubble from="them" delay={alertAt} avatar="ubuntu" tone="alert" fullWidth>
            <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
              <div
                style={{
                  width: 96,
                  height: 96,
                  borderRadius: 22,
                  backgroundColor: "rgba(255, 68, 88, 0.22)",
                  border: `2px solid ${PALETTE.danger}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <LockIcon color={PALETTE.danger} size={54} />
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                <div
                  style={{
                    fontFamily: display,
                    fontWeight: 800,
                    fontSize: 78,
                    lineHeight: 1.0,
                    color: "#FFFFFF",
                    fontVariantNumeric: "tabular-nums",
                    letterSpacing: "-0.02em",
                  }}
                >
                  PORT 22
                </div>
                <div
                  style={{
                    fontFamily: sans,
                    fontWeight: 700,
                    fontSize: 40,
                    color: "#FF8A96",
                    lineHeight: 1.2,
                  }}
                >
                  Chưa mở SSH
                </div>
              </div>
            </div>
          </ChatBubble>

          {/* Frantic dev typing dots in red */}
          <div style={{ minHeight: 74, display: "flex", justifyContent: "flex-end" }}>
            <TypingBubble from="me" avatar="bash" start={148} dotColor={PALETTE.danger} speed={0.34} />
          </div>
        </div>

        {/* Lower: Simon's Cat wide-eyed scared panic sticker */}
        <div
          style={{
            height: 470,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {local >= catAt && (
            <div
              style={{
                position: "relative",
                width: 465,
                height: 465,
                opacity: interpolate(local - catAt, [0, 6], [0, 1], { extrapolateRight: "clamp" }),
                transform: `translateX(${shakeX}px) scale(${0.96 + 0.04 * catSpring + beatKick * 0.04})`,
              }}
            >
              <Meme
                slug={SLUG}
                file={MEMES.s4.file}
                width={MEMES.s4.width}
                height={MEMES.s4.height}
                style={{ position: "relative", width: "100%", height: "100%" }}
              />
            </div>
          )}
        </div>
      </div>

      {alertFlash > 0 && (
        <AbsoluteFill
          style={{
            backgroundColor: PALETTE.danger,
            opacity: alertFlash,
            pointerEvents: "none",
          }}
        />
      )}
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------------ Scene 5: Reinstall (1152..1512)
// Sad violin outro! Phrase mark at global 1230 (local 78) triggers Reinstall button + giant crying cat.
export const Scene5Reinstall: React.FC = () => {
  const local = useCurrentFrame();

  const phraseAt = 78; // global 1230 = phrases[1] & energy breakdown (0.229)
  const clickAt = 156;

  const panelIn = interpolate(local, [phraseAt, phraseAt + 18], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });

  // Tactile press scale 0.96 on button click at local=156.
  const btnScale =
    local < clickAt
      ? 1
      : interpolate(local - clickAt, [0, 5, 16], [0.96, 0.96, 1], { extrapolateRight: "clamp" });

  const clicked = local >= clickAt;
  const progressW =
    local < clickAt
      ? 0
      : interpolate(local - clickAt, [0, 160], [0, 100], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: easeOut,
        });
  const spinDeg =
    local < clickAt ? 0 : interpolate(local - clickAt, [0, 180], [0, 540], { extrapolateRight: "clamp" });

  const catIn = interpolate(local, [phraseAt, phraseAt + 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });
  const catSlowZoom =
    local < phraseAt
      ? 0.94
      : interpolate(local - phraseAt, [0, 280], [0.98, 1.05], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill>
      <Backdrop sceneStart={S5_START} mood="sad" />

      <Sfx id="pop" at={38} volume={0.18} />
      <Sfx id="pop" at={clickAt} volume={0.24} />

      <div style={SAFE_BOX}>
        {/* Top: defeated message + Reinstall VPS action card */}
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ minHeight: 112 }}>
            <TypingBubble from="me" avatar="linux" start={6} end={38} dotColor={PALETTE.sadIce} speed={0.14} />
            <ChatBubble from="me" delay={38} avatar="linux" tone="sad" time="01:05" check="double">
              <div style={{ fontSize: 40, fontWeight: 700, color: "#D6E6F5" }}>Toang thật rồi...</div>
            </ChatBubble>
          </div>

          {local >= phraseAt && (
            <div
              style={{
                backgroundColor: PALETTE.surfaceMuted,
                border: `1.5px solid ${clicked ? PALETTE.sadIce : PALETTE.bubbleSadBorder}`,
                borderRadius: 26,
                padding: "22px 26px",
                opacity: panelIn,
                transform: `translateY(${(1 - panelIn) * 16}px) scale(${0.95 + panelIn * 0.05})`,
                boxShadow: "0 14px 34px rgba(0,0,0,0.42)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 16,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <BrandAvatar kind="ubuntu" size={54} ring={PALETTE.sadIce} />
                  <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 38, color: PALETTE.text }}>
                    VPS
                  </div>
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 14,
                    padding: "14px 26px",
                    borderRadius: 18,
                    backgroundColor: clicked ? "#27435D" : "#1C2E3F",
                    border: `2px solid ${clicked ? "#A8D0F0" : PALETTE.sadIce}`,
                    color: "#FFFFFF",
                    fontFamily: sans,
                    fontWeight: 700,
                    fontSize: 36,
                    transform: `scale(${btnScale})`,
                  }}
                >
                  <div style={{ display: "flex", transform: `rotate(${spinDeg}deg)` }}>
                    <RefreshIcon color="#A8D0F0" size={36} />
                  </div>
                  <span>Cài lại VPS</span>
                </div>
              </div>

              {/* Calm reinstall progress rail */}
              <div
                style={{
                  marginTop: 18,
                  height: 10,
                  borderRadius: 99,
                  backgroundColor: "rgba(130, 174, 212, 0.18)",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    width: `${progressW}%`,
                    height: "100%",
                    borderRadius: 99,
                    backgroundColor: PALETTE.sadIce,
                  }}
                />
              </div>
            </div>
          )}
        </div>

        {/* Middle: iconic crying cat meme centerpiece */}
        <div
          style={{
            height: 430,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {local >= phraseAt && (
            <div
              style={{
                position: "relative",
                width: 490,
                height: Math.round((490 * MEMES.s5.height) / MEMES.s5.width),
                opacity: catIn,
                transform: `scale(${catSlowZoom})`,
              }}
            >
              <Meme
                slug={SLUG}
                file={MEMES.s5.file}
                width={MEMES.s5.width}
                height={MEMES.s5.height}
                style={{ position: "relative", width: "100%", height: "100%" }}
              />
            </div>
          )}
        </div>

        {/* Bottom exact meme caption */}
        <MemeCaption text={HEADLINES.s5} size={56} style={CAPTION_STYLE} />
      </div>
    </AbsoluteFill>
  );
};
