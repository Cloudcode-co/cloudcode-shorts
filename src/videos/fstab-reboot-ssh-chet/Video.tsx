import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { staticFile } from "remotion";
import { MemeCaption, type VideoDef, type VideoProps } from "../../kit";
import script from "./script.json";
import facts from "./facts.json";

const MemeVideo: React.FC<VideoProps> = ({ guide }) => {
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();

  // Scene timing (in seconds)
  const s1End = 5;
  const s2End = 5 + 4.2;
  const s3End = 5 + 4.2 + 4.5;
  const totalDuration = 25.2;

  // Convert to frames
  const scene2Start = s1End * fps;
  const scene3Start = s2End * fps;
  const scene4Start = s3End * fps;
  const totalDurationFrames = totalDuration * fps;

  return (
    <>
      <AbsoluteFill style={{ backgroundColor: "#0a0a0f" }}>
        {/* Scene 1: Hook - Prep work (0-5s) */}
        {frame < scene2Start && (
          <AbsoluteFill style={{ padding: "40px", overflow: "hidden" }}>
            <MemeCaption
              text={script.scenes[0].headline}
              style={{
                fontSize: 42,
                fontWeight: 500,
                color: "#ffffff",
                textShadow: "0 2px 4px rgba(0,0,0,0.5)",
                maxWidth: "90%",
              }}
            />
            <img
              src={staticFile(`videos/fstab-reboot-ssh-chet/memes/${facts.memes[0].file}`)}
              style={{
                position: "absolute",
                bottom: "20px",
                right: "20px",
                width: 160,
                height: 100,
              }}
            />
            <img
              src={staticFile(`videos/fstab-reboot-ssh-chet/images/bedroom-at-night-computer-pixabay-5884606.jpg`)}
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover",
                opacity: 0.15,
              }}
            />
          </AbsoluteFill>
        )}

        {/* Scene 2: Build - The mistake (5-9.2s) */}
        {frame >= scene2Start && frame < scene3Start && (
          <AbsoluteFill
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              padding: "40px",
            }}
          >
            <MemeCaption
              text={script.scenes[1].headline}
              style={{
                fontSize: 40,
                fontWeight: 400,
                color: "#ffffff",
                textShadow: "0 2px 4px rgba(0,0,0,0.5)",
                maxWidth: "85%",
                textAlign: "center",
              }}
            />
            <img
              src={staticFile(`videos/fstab-reboot-ssh-chet/memes/${facts.memes[1].file}`)}
              style={{
                position: "absolute",
                top: "40px",
                left: "40px",
                width: 150,
                height: 110,
                animation: "jitter 0.3s ease-in-out infinite",
                animationDelay: `${interpolate(frame - scene2Start, [0, 30], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                  easing: Easing.bezier(0.23, 1, 0.32, 1),
                })} s`,
              }}
            />
          </AbsoluteFill>
        )}

        {/* Scene 3: Panic - Emergency mode (9.2-13.7s) */}
        {frame >= scene3Start && frame < scene4Start && (
          <AbsoluteFill
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              padding: "40px",
            }}
          >
            <MemeCaption
              text={script.scenes[2].headline}
              style={{
                fontSize: 38,
                fontWeight: 500,
                color: "#ff4757",
                textShadow: "0 2px 4px rgba(0,0,0,0.5)",
                maxWidth: "90%",
                textAlign: "center",
                textTransform: "uppercase",
                letterSpacing: "1px",
              }}
            />
            <img
              src={staticFile(`videos/fstab-reboot-ssh-chet/memes/${facts.memes[2].file}`)}
              style={{
                position: "absolute",
                top: "20px",
                right: "20px",
                width: 180,
                height: 115,
                animation: "spin 0.5s ease-in-out infinite",
              }}
            />
          </AbsoluteFill>
        )}

        {/* Scene 4: Resolution - Rescue mode (13.7-20.2s) */}
        {frame >= scene4Start && frame < totalDurationFrames && (
          <AbsoluteFill style={{ padding: "40px", overflow: "hidden" }}>
            <MemeCaption
              text={script.scenes[3].headline}
              style={{
                fontSize: 39,
                fontWeight: 500,
                color: "#ffffff",
                textShadow: "0 2px 4px rgba(0,0,0,0.5)",
                maxWidth: "88%",
              }}
            />
            <img
              src={staticFile(`videos/fstab-reboot-ssh-chet/memes/${facts.memes[3].file}`)}
              style={{
                position: "absolute",
                top: "30px",
                left: "30px",
                width: 140,
                height: 120,
                animation: "cry 2s ease-in-out infinite",
              }}
            />
            <div
              style={{
                position: "absolute",
                bottom: "60px",
                right: "40px",
                width: 80,
                height: 80,
                borderRadius: "50%",
                background: `radial-gradient(circle, rgba(255,71,87,0.8) 0%, transparent 70%)`,
                animation: "pulse 1.5s ease-in-out infinite reverse",
              }}
            />
          </AbsoluteFill>
        )}

        {/* Scene 5: Punchline - The lesson (20.2-25.2s) */}
        {frame >= totalDurationFrames - 1 && (
          <AbsoluteFill
            style={{
              display: "flex",
              justifyContent: "center",
              flexDirection: "column",
              alignItems: "center",
              padding: "40px",
            }}
          >
            <MemeCaption
              text={script.scenes[4].headline}
              style={{
                fontSize: 44,
                fontWeight: 600,
                color: "#2ed573",
                textShadow: "0 2px 4px rgba(0,0,0,0.5)",
                maxWidth: "92%",
                textAlign: "center",
                marginBottom: 30,
              }}
            />
            <img
              src={staticFile(`videos/fstab-reboot-ssh-chet/memes/${facts.memes[4].file}`)}
              style={{
                width: 200,
                height: 140,
                animation: "facepalm 1.5s ease-out forwards",
              }}
            />
            <div
              style={{
                marginTop: 30,
                padding: "15px 40px",
                background: "rgba(46, 213, 115, 0.2)",
                borderRadius: 20,
                border: "2px solid #2ed573",
                animation: "fadeInUp 0.6s ease-out",
              }}
            >
              <MemeCaption
                text="3 tab SSH: 2 work, 1 pray"
                style={{
                  fontSize: 32,
                  fontWeight: 600,
                  color: "#2ed573",
                  margin: 0,
                }}
              />
            </div>
          </AbsoluteFill>
        )}

        {/* Global animations */}
        <style>
          {`
            @keyframes jitter {
              0%, 100% { transform: translateX(0px) rotate(0deg); }
              25% { transform: translateX(-12px) rotate(-12deg); }
              75% { transform: translateX(12px) rotate(12deg); }
            }

            @keyframes spin {
              0% { transform: rotate(0deg) scale(1); }
              50% { transform: rotate(180deg) scale(1.1); }
              100% { transform: rotate(360deg) scale(1); }
            }

            @keyframes cry {
              0%, 100% { transform: translateY(0px); }
              50% { transform: translateY(10px); }
            }

            @keyframes pulse {
              0%, 100% { transform: scale(1); opacity: 0.7; }
              50% { transform: scale(1.2); opacity: 0.3; }
            }

            @keyframes facepalm {
              from {
                transform: scale(0) rotate(90deg);
                opacity: 0;
              }
              50% {
                transform: scale(1.15) rotate(-15deg);
              }
              to {
                transform: scale(1) rotate(0deg);
                opacity: 1;
              }
            }

            @keyframes fadeInUp {
              from {
                opacity: 0;
                transform: translateY(25px);
              }
              to {
                opacity: 1;
                transform: translateY(0);
              }
            }
          `}
        </style>
      </AbsoluteFill>
    </>
  );
};

export const video: VideoDef = {
  id: "fstab-reboot-ssh-chet",
  component: MemeVideo,
  durationInFrames: 1512, // 25.2 seconds * 60fps
};
