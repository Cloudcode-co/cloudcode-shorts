import { AbsoluteFill, Easing, OffthreadVideo, interpolate, useCurrentFrame } from "remotion";
import { C, a, quiz } from "../palette";
import { Panel, RepoLogo, Set, rise, useP } from "../parts";

// s4 + s5: the AI works through the open SSH session, and every command
// waits behind a button you press. s4 = 502, s5 = 570 (1072 total).

const S5 = 502;

const Node: React.FC<{
  children: React.ReactNode;
  tint: string;
  style?: React.CSSProperties;
  at: number;
  glow?: number;
}> = ({ children, tint, style, at, glow = 0 }) => {
  const p = useP(at, 16);
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        height: 140,
        borderRadius: 30,
        border: `3px solid ${tint}`,
        background: "linear-gradient(160deg, rgba(43,27,102,0.96), rgba(20,12,52,0.96))",
        display: "flex",
        alignItems: "center",
        gap: 22,
        padding: "0 26px",
        boxSizing: "border-box",
        opacity: p,
        transform: `translateY(${(1 - p) * 26}px)`,
        boxShadow: `0 0 ${18 + glow * 30}px ${tint}33`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

const Statement: React.FC<{ text: string; at: number; style?: React.CSSProperties }> = ({
  text,
  at,
  style,
}) => {
  const p = useP(at, 14);
  return (
    <div
      style={{
        height: 106,
        borderRadius: 24,
        borderLeft: `8px solid ${C.gold}`,
        background: "rgba(29,17,74,0.9)",
        display: "flex",
        alignItems: "center",
        padding: "0 26px",
        fontSize: 40,
        fontWeight: 700,
        color: C.cream,
        lineHeight: 1.1,
        boxSizing: "border-box",
        ...rise(p, 22),
        ...style,
      }}
    >
      {text}
    </div>
  );
};

export const ShotC: React.FC = () => {
  const f = useCurrentFrame();
  const t5 = f - S5;
  const head4 = interpolate(f, [S5, S5 + 14], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const head5 = interpolate(f, [S5, S5 + 14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const serverIn = useP(50, 18);
  const gateIn = interpolate(t5, [210, 238], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.25)),
  });
  const press = interpolate(t5, [380, 392, 404], [0, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const open = interpolate(t5, [400, 430], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.23, 1, 0.32, 1),
  });
  const approved = t5 >= 400;

  // The command packet rides the open stretch between the proxy and the
  // server; at the gate it waits on the gate's edge until approved. It never
  // crosses a label.
  const gapPhase = ((f + 20) % 70) / 70;
  const afterP = Math.min(1, Math.max(0, (f - (S5 + 430)) / 30));
  const held = t5 > 238 && !approved;
  const packetY = held ? 300 : 548 + (approved ? afterP : gapPhase) * 40;
  const packetOn = !approved || afterP < 1;

  return (
    <Set brandSpace>
      <AbsoluteFill style={{ fontFamily: quiz }}>
        {/* headline panel: s4 then s5 */}
        <Panel
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 0,
            height: 150,
            padding: "0 30px",
            display: "flex",
            alignItems: "center",
            overflow: "hidden",
          }}
          glow={head5 * 0.7}
        >
          <div
            style={{
              position: "absolute",
              left: 30,
              right: 30,
              fontSize: 52,
              fontWeight: 800,
              lineHeight: 1.08,
              color: C.cream,
              opacity: head4,
              transform: `translateY(${-head5 * 18}px)`,
              textWrap: "balance",
            }}
          >
            Thao tác qua terminal SSH liên kết
          </div>
          <div
            style={{
              position: "absolute",
              left: 30,
              right: 30,
              fontSize: 56,
              fontWeight: 800,
              lineHeight: 1.06,
              color: C.cream,
              opacity: head5,
              transform: `translateY(${(1 - head5) * 18}px)`,
              textWrap: "balance",
            }}
          >
            Minh bạch và an toàn
          </div>
        </Panel>

        {/* the link: your machine → gate → proxy → server */}
        <div
          style={{
            position: "absolute",
            left: 386,
            top: 304,
            width: 6,
            height: 300,
            background: "linear-gradient(180deg, rgba(95,201,75,0.5), rgba(255,197,61,0.32))",
            borderRadius: 3,
          }}
        />

        <Node at={0} tint="rgba(95,201,75,0.8)" style={{ top: 164 }} glow={0.5}>
          <RepoLogo src={a("repos/TangGee.png")} size={92} radius={22} />
          <div>
            <div style={{ fontSize: 44, fontWeight: 800, color: C.cream }}>AI aiopsterm</div>
            <div style={{ fontSize: 34, fontWeight: 700, color: C.mute }}>trên máy của bạn</div>
          </div>
          <div
            style={{
              marginLeft: "auto",
              fontSize: 34,
              fontWeight: 700,
              color: C.greenHot,
              border: `2px solid ${C.green}`,
              borderRadius: 18,
              padding: "6px 14px",
            }}
          >
            Phiên SSH
          </div>
        </Node>

        {/* the gate drops over the link */}
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 306,
            height: 90,
            borderRadius: 22,
            border: `3px solid ${approved ? C.green : C.gold}`,
            background: "linear-gradient(180deg, rgba(48,30,118,0.98), rgba(20,12,52,0.98))",
            display: "flex",
            alignItems: "center",
            gap: 14,
            padding: "0 16px 0 20px",
            boxSizing: "border-box",
            opacity: gateIn,
            transform: `translateY(${(1 - gateIn) * -46}px) scale(${0.96 + gateIn * 0.04})`,
            boxShadow: `0 0 ${approved ? 34 + open * 24 : 20}px ${approved ? C.green : C.gold}44`,
            zIndex: 3,
          }}
        >
          {approved ? (
            <span style={{ fontSize: 40, fontWeight: 800, color: C.greenHot }}>✓</span>
          ) : (
            <svg width="28" height="32" viewBox="0 0 24 28" style={{ flexShrink: 0 }}>
              <rect x="3" y="12" width="18" height="14" rx="3" fill="none" stroke={C.gold} strokeWidth="2.4" />
              <path d="M7 12V9a5 5 0 0 1 10 0v3" fill="none" stroke={C.gold} strokeWidth="2.4" />
            </svg>
          )}
          <div style={{ fontSize: 34, fontWeight: 700, color: C.cream, lineHeight: 1.1 }}>
            {approved ? "Đã duyệt, lệnh được chạy" : "Lệnh chờ bạn duyệt"}
          </div>
          <div
            style={{
              marginLeft: "auto",
              padding: "8px 20px 10px",
              borderRadius: 18,
              background: approved
                ? `linear-gradient(180deg, ${C.greenHot}, ${C.green})`
                : `linear-gradient(180deg, ${C.goldHot}, ${C.gold})`,
              color: approved ? "#0D2B08" : C.ink,
              fontSize: 36,
              fontWeight: 800,
              transform: `scale(${1 - press * 0.09})`,
              boxShadow: "inset 0 -5px 0 rgba(0,0,0,0.18)",
              flexShrink: 0,
            }}
          >
            {approved ? "Đã duyệt" : "Duyệt"}
          </div>
        </div>

        {/* packet over the link, under the gate's z-layer */}
        <div
          style={{
            position: "absolute",
            left: 376,
            top: packetY,
            width: 26,
            height: 26,
            borderRadius: 13,
            background: held ? C.goldHot : C.greenHot,
            boxShadow: `0 0 24px ${held ? C.gold : C.green}`,
            zIndex: 4,
            opacity: packetOn ? 1 : 0,
          }}
        />

        <Node at={200} tint="rgba(255,197,61,0.65)" style={{ top: 404 }}>
          <div
            style={{
              width: 84,
              height: 84,
              borderRadius: 24,
              background: "rgba(255,197,61,0.14)",
              border: `3px solid ${C.gold}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <svg width="48" height="54" viewBox="0 0 24 28">
              <path d="M12 1.5 22 6v8c0 6.6-4.4 11-10 12.5C6.4 25 2 20.6 2 14V6L12 1.5Z" fill="none" stroke={C.gold} strokeWidth="2.2" />
              <path d="m7.5 13.6 3 3 6-6.2" fill="none" stroke={C.gold} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <div>
            <div style={{ fontSize: 42, fontWeight: 800, color: C.cream }}>Proxy / Bastion</div>
            <div style={{ fontSize: 34, fontWeight: 700, color: C.mute }}>host trung gian</div>
          </div>
          <div style={{ marginLeft: "auto", fontSize: 34, fontWeight: 700, color: C.gold }}>
            Đi xuyên qua
          </div>
        </Node>

        {/* the server at the other end */}
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 604,
            height: 240,
            borderRadius: 30,
            overflow: "hidden",
            border: "3px solid rgba(255,197,61,0.5)",
            boxShadow: `0 0 ${approved ? 34 + open * 24 : 16}px ${approved ? C.green : C.gold}30`,
            opacity: serverIn,
            transform: `translateY(${(1 - serverIn) * 26}px)`,
          }}
        >
          <OffthreadVideo
            src={a("footage/modern-data-center-server-racks-pixabay-171185.mp4")}
            muted
            trimBefore={40}
            style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 18%" }}
          />
          <AbsoluteFill style={{ background: "linear-gradient(0deg, rgba(10,5,28,0.85), rgba(10,5,28,0) 55%)" }} />
          <div
            style={{
              position: "absolute",
              left: 24,
              bottom: 18,
              display: "flex",
              alignItems: "center",
              gap: 12,
              fontSize: 40,
              fontWeight: 800,
              color: C.cream,
            }}
          >
            Máy chủ
            <span style={{ fontSize: 34, fontWeight: 700, color: approved ? C.greenHot : C.mute }}>
              {approved ? "nhận lệnh" : "chưa nhận lệnh"}
            </span>
          </div>
        </div>

        {/* what the voice says */}
        <div style={{ position: "absolute", left: 0, right: 0, top: 870 }}>
          <div style={{ opacity: 1 - head5 }}>
            <Statement text="Chạy qua phiên SSH trực tiếp" at={30} />
            <Statement text="Hỗ trợ máy chủ qua Proxy và Bastion" at={250} style={{ marginTop: 14 }} />
          </div>
          <div style={{ position: "absolute", left: 0, right: 0, top: 0, opacity: head5 }}>
            <Statement text="Tất cả câu lệnh đều hiển thị" at={S5 + 10} />
            <Statement
              text="Bắt buộc phê duyệt trước khi chạy"
              at={S5 + 150}
              style={{ marginTop: 14 }}
            />
          </div>
        </div>
      </AbsoluteFill>
    </Set>
  );
};
