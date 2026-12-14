import { OffthreadVideo, AbsoluteFill } from "remotion";
import { display } from "../../kit/theme";
import * as kit from "../../kit";

const slab = (name: string) => kit.videoAsset("memtest86plus-v9-10-homelab-ram", name);

type VideoProps = kit.VideoProps;

const PALETTE = {
  BASE: "#1a1a1a",
  FOOTAGE: "#0f0f0f",
  TEXT: "#FFFFFF",
  ACCENT: "#BFA05A",
  SECONDARY: "#8B9BB4",
};

const Vignette = () => (
  <div
    style={{
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: "radial-gradient(ellipse at center, transparent 0%, rgba(0,0,0,0.6) 100%)",
      pointerEvents: "none",
    }}
  />
);

const Scene1 = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.BASE }}>
      <OffthreadVideo
        src={slab("footage/friends-gaming-late-night-pixabay-363873.mp4")}
        muted
        style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.85 }}
        durationInFrames={440}
        startFrom={0}
      />
      <Vignette />
      <div
        style={{
          position: "absolute",
          bottom: "320px",
          left: "80px",
          right: "80px",
          fontFamily: "Georgia, 'Times New Roman', serif",
          fontSize: 64,
          fontWeight: 500,
          color: PALETTE.TEXT,
        }}
      >
        Server crash giữa trận
      </div>
      <div
        style={{
          position: "absolute",
          bottom: "220px",
          left: "80px",
          right: "80px",
          fontFamily: "Georgia, 'Times New Roman', serif",
          fontSize: 64,
          fontWeight: 500,
          color: PALETTE.TEXT,
        }}
      >
        DDR5 multi-rank
      </div>
    </AbsoluteFill>
  );
};

const Scene2 = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.FOOTAGE }}>
      <OffthreadVideo
        src={slab("footage/bios-boot-screen-computer-startup-pixabay-22354.mp4")}
        muted
        style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.75 }}
        durationInFrames={575}
        startFrom={0}
      />
      <Vignette />
      <div
        style={{
          position: "absolute",
          top: "140px",
          left: "80px",
          fontFamily: "Georgia, 'Times New Roman', serif",
          fontSize: 56,
          fontWeight: 500,
          color: PALETTE.TEXT,
        }}
      >
        BIOS test RAM quá sơ sài
      </div>
    </AbsoluteFill>
  );
};

const Scene3 = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.FOOTAGE }}>
      <OffthreadVideo
        src={slab("footage/server-room-dark-aisle-data-center-pixabay-14900.mp4")}
        muted
        style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.8 }}
        durationInFrames={446}
        startFrom={0}
      />
      <Vignette />
      <div
        style={{
          position: "absolute",
          bottom: "320px",
          left: "80px",
          right: "80px",
          fontFamily: "Georgia, 'Times New Roman', serif",
          fontSize: 64,
          fontWeight: 500,
          color: PALETTE.TEXT,
        }}
      >
        Ngoài OS nên thấy gần hết RAM
      </div>
      <div
        style={{
          position: "absolute",
          bottom: "220px",
          left: "80px",
          right: "80px",
          fontFamily: "Georgia, 'Times New Roman', serif",
          fontSize: 64,
          fontWeight: 500,
          color: PALETTE.TEXT,
        }}
      >
        Kernel không giữ chỗ
      </div>
    </AbsoluteFill>
  );
};

const Scene4 = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.BASE }}>
      <OffthreadVideo
        src={slab("footage/server-rack-blinking-lights-pixabay-377885.mp4")}
        muted
        style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.8 }}
        durationInFrames={723}
        startFrom={0}
      />
      <Vignette />
      <div
        style={{
          position: "absolute",
          top: "180px",
          left: "80px",
          right: "80px",
          fontFamily: "Georgia, 'Times New Roman', serif",
          fontSize: 64,
          fontWeight: 500,
          color: PALETTE.ACCENT,
        }}
      >
        v9.10, phát hành 03/12/2026
      </div>
    </AbsoluteFill>
  );
};

const Scene5 = () => {
  return (
    <div style={{ width: "100%", height: "100%", position: "relative", backgroundColor: PALETTE.BASE }}>
      <div style={{ flex: 1, height: "60%", borderRadius: 40, background: "#2a2a2a", padding: 60, display: "flex", flexDirection: "column", justifyContent: "center", gap: 30 }}>
        <div style={{ fontFamily: "Georgia, 'Times New Roman', serif", fontSize: 72, fontWeight: 600, color: PALETTE.ACCENT }}>SOURCE</div>
        <div style={{ fontFamily: "JetBrains Mono", fontSize: 48, color: PALETTE.TEXT }}>source + ISO</div>
      </div>
      <div style={{ flex: 1, height: "60%", borderRadius: 40, background: "#2a2a2a", padding: 60, display: "flex", flexDirection: "column", justifyContent: "center", gap: 30 }}>
        <div style={{ fontFamily: "Georgia, 'Times New Roman', serif", fontSize: 72, fontWeight: 600, color: PALETTE.ACCENT }}>BUILD</div>
        <div style={{ fontFamily: "JetBrains Mono", fontSize: 48, color: PALETTE.TEXT }}>make → mt86plus</div>
      </div>
    </div>
  );
};

const Scene6 = () => {
  return (
    <div style={{ width: "100%", height: "100%", position: "relative", flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 60, backgroundColor: PALETTE.BASE }}>
      <div style={{ flex: 1, flexShrink: 0, width: "70%" }}>
        <div style={{ fontFamily: "Georgia, 'Times New Roman', serif", fontSize: 56, fontWeight: 600, color: PALETTE.ACCENT, marginBottom: 40 }}>MAKE ISO</div>
        <div style={{ fontFamily: "JetBrains Mono", fontSize: 52, color: PALETTE.TEXT, lineHeight: 1.6, backgroundColor: "#1a1a1a", padding: 40, borderRadius: 24 }}>make iso</div>
      </div>
      <div style={{ flex: 1, flexShrink: 0, width: "70%" }}>
        <div style={{ fontFamily: "Georgia, 'Times New Roman', serif", fontSize: 56, fontWeight: 600, color: PALETTE.ACCENT, marginBottom: 40 }}>GRUB ENTRY</div>
        <div style={{ fontFamily: "JetBrains Mono", fontSize: 52, color: PALETTE.TEXT, lineHeight: 1.6, backgroundColor: "#1a1a1a", padding: 40, borderRadius: 24 }}>boot mt86plus</div>
      </div>
    </div>
  );
};

const Scene7 = () => {
  return (
    <div style={{ width: "100%", height: "100%", position: "relative", alignItems: "center", justifyContent: "center", gap: 50, backgroundColor: PALETTE.BASE }}>
      <div style={{ width: "80%", borderRadius: 48, background: "#1a1a1a", padding: 80, border: 3, borderColor: PALETTE.ACCENT }}>
        <div style={{ fontFamily: "Georgia, 'Times New Roman', serif", fontSize: 64, fontWeight: 600, color: PALETTE.ACCENT, marginBottom: 40 }}>KHÔNG INITRD</div>
        <div style={{ fontFamily: "Georgia, 'Times New Roman', serif", fontSize: 48, color: PALETTE.SECONDARY, lineHeight: 1.5 }}>Thể hiện như kernel - không dùng initrd</div>
      </div>
    </div>
  );
};

const Scene8 = () => {
  return (
    <div style={{ width: "100%", height: "100%", position: "relative", alignItems: "center", justifyContent: "center", gap: 60, backgroundColor: PALETTE.BASE }}>
      <div style={{ width: "80%" }}>
        <div style={{ fontFamily: "Georgia, 'Times New Roman', serif", fontSize: 56, fontWeight: 600, color: PALETTE.ACCENT, marginBottom: 40 }}>SECURE BOOT</div>
        <div style={{ fontFamily: "JetBrains Mono", fontSize: 48, color: PALETTE.TEXT, lineHeight: 1.8 }}>Tự ký bằng khoá</div>
        <div style={{ fontFamily: "JetBrains Mono", fontSize: 48, color: PALETTE.TEXT, lineHeight: 1.8 }}>Chưa Microsoft ký</div>
        <div style={{ fontFamily: "JetBrains Mono", fontSize: 48, color: PALETTE.TEXT, lineHeight: 1.8, marginTop: 20 }}>Thêm root CA vào db</div>
      </div>
    </div>
  );
};

const Scene9 = () => {
  return (
    <div style={{ width: "100%", height: "100%", position: "relative", alignItems: "center", justifyContent: "center", backgroundColor: PALETTE.ACCENT }}>
      <div
        style={{
          fontSize: 140,
          fontWeight: 800,
          fontFamily: display,
          color: PALETTE.TEXT,
        }}
      >
        MEMTEST86+
      </div>
    </div>
  );
};

const Scene10 = () => {
  return (
    <div style={{ width: "100%", height: "100%", position: "relative", flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 60, backgroundColor: PALETTE.BASE }}>
      <OffthreadVideo
        src={slab("footage/developer-desk-at-night-pixabay-1175.mp4")}
        muted
        style={{ width: "50%", height: "60%", objectFit: "cover", opacity: 0.9 }}
        durationInFrames={440}
        startFrom={0}
      />
      <div style={{ flex: 1, height: 300, borderRadius: 40, background: "#2a2a2a", display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column" }}>
        <div style={{ fontFamily: "Georgia, 'Times New Roman', serif", fontSize: 72, fontWeight: 600, color: PALETTE.ACCENT, marginBottom: 40 }}>MEMTESTER</div>
        <div style={{ fontFamily: "JetBrains Mono", fontSize: 48, color: PALETTE.TEXT }}>Chạy trong OS</div>
      </div>
    </div>
  );
};

const Scene11 = () => {
  return (
    <div style={{ width: "100%", height: "100%", position: "relative", alignItems: "center", justifyContent: "center", gap: 50, backgroundColor: PALETTE.BASE }}>
      <div style={{ width: "80%" }}>
        <div style={{ fontFamily: "Georgia, 'Times New Roman', serif", fontSize: 56, fontWeight: 600, color: PALETTE.ACCENT, marginBottom: 40 }}>-p ghi đè vùng nhớ</div>
        <div style={{ fontFamily: "\"JetBrains Mono\", Courier New", fontSize: 64, color: PALETTE.TEXT }}>-p 0x0c0000 64k</div>
      </div>
    </div>
  );
};

const Scene12 = () => {
  return (
    <div style={{ width: "100%", height: "100%", position: "relative", alignItems: "center", justifyContent: "center", gap: 60, backgroundColor: PALETTE.BASE }}>
      <OffthreadVideo
        src={slab("footage/hands-installing-ram-stick-pixabay-238543.mp4")}
        muted
        style={{ width: "50%", height: "60%", objectFit: "cover", opacity: 0.8 }}
        durationInFrames={517}
        startFrom={0}
      />
      <div style={{ flex: 1, height: 350, borderRadius: 40, background: "#2a2a2a", padding: 50 }}>
        <div style={{ fontFamily: "Georgia, 'Times New Roman', serif", fontSize: 56, fontWeight: 600, color: PALETTE.ACCENT, marginBottom: 40 }}>PASSMARK</div>
        <div style={{ fontFamily: display, fontSize: 140, fontWeight: 800, color: PALETTE.SECONDARY }}>2023</div>
        <div style={{ fontFamily: "JetBrains Mono", fontSize: 40, color: PALETTE.TEXT, marginTop: 20 }}>FREEMIUM</div>
      </div>
    </div>
  );
};

const Scene13 = () => {
  return (
    <div style={{ width: "100%", height: "100%", position: "relative", alignItems: "center", justifyContent: "center", gap: 50, backgroundColor: PALETTE.BASE }}>
      <div style={{ width: "85%" }}>
        <div style={{ fontFamily: "Georgia, 'Times New Roman', serif", fontSize: 72, fontWeight: 600, color: PALETTE.ACCENT, marginBottom: 50 }}>VÒNG LẶP VÔ TẬN</div>
        <div style={{ fontFamily: "JetBrains Mono", fontSize: 64, color: PALETTE.TEXT, lineHeight: 1.8 }}>1 pass = test hết RAM</div>
        <div style={{ fontFamily: "JetBrains Mono", fontSize: 64, color: PALETTE.TEXT, lineHeight: 1.8 }}>Dừng bằng ESC</div>
        <div style={{ fontFamily: "JetBrains Mono", fontSize: 64, color: PALETTE.TEXT, lineHeight: 1.8 }}>Tháo từng thanh</div>
      </div>
    </div>
  );
};

const Scene14 = () => {
  return (
    <div style={{ width: "100%", height: "100%", position: "relative", alignItems: "center", justifyContent: "center", gap: 60, backgroundColor: PALETTE.ACCENT }}>
      <div style={{ width: "80%" }}>
        <div style={{ fontFamily: display, fontSize: 100, fontWeight: 800, color: PALETTE.TEXT }}>SAVE</div>
        <div style={{ fontFamily: "Georgia, 'Times New Roman', serif", fontSize: 72, fontWeight: 500, color: PALETTE.TEXT, marginTop: 30 }}>Video lại để lúc crash còn thử</div>
        <div style={{ fontFamily: "Georgia, 'Times New Roman', serif", fontSize: 72, fontWeight: 500, color: PALETTE.TEXT, marginTop: 30 }}>Follow để xem tiếp</div>
      </div>
    </div>
  );
};

export const Video = (_props: VideoProps) => {
  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.BASE }}>
      <Scene1 />
      <Scene2 />
      <Scene3 />
      <Scene4 />
      <Scene5 />
      <Scene6 />
      <Scene7 />
      <Scene8 />
      <Scene9 />
      <Scene10 />
      <Scene11 />
      <Scene12 />
      <Scene13 />
      <Scene14 />
    </AbsoluteFill>
  );
};

type VideoCompound = {
  id: string;
  component: React.FC<VideoProps>;
  durationInFrames: number;
};

export const video: VideoCompound = {
  id: "memtest86plus-v9-10-homelab-ram",
  component: Video,
  durationInFrames: 8040,
};
