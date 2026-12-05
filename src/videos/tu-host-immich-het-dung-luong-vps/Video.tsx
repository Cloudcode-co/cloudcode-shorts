import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { AbsoluteFill, staticFile } from "remotion";
import { whip, flash, zoomPunch } from "../../kit/transitions";
import { Music } from "../../kit/audio";
import { Meme } from "../../kit";
import { MemeCaption } from "../../kit/MemeCaption";
import type { VideoDef } from "../../kit/timing";
import script from "./script.json";
import facts from "./facts.json";
import timeline from "./timeline.json";

export const video: VideoDef = {
  id: script.slug,
  component: MemeVideo,
  durationInFrames: timeline.total * 60,
};

interface MemeSceneProps {
  headline: string;
  meme: { file: string; width: number; height: number };
  background: string;
}

function MemeScene({ headline, meme, background }: MemeSceneProps) {
  return (
    <>
      {/* Background image */}
      <img
        src={staticFile(`videos/${video.id}/${background}`)}
        style={{
          position: "absolute" as const,
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          opacity: 0.6,
        }}
        alt="Background"
      />

      {/* Caption at top */}
      <div
        style={{
          position: "absolute" as const,
          top: "15%",
          left: "50%",
          transform: "translateX(-50%)",
          width: "80%",
          textAlign: "center",
          zIndex: 2,
        }}
      >
        <MemeCaption text={headline} size={headline.length > 40 ? 56 : 72} />
      </div>

      {/* Meme at bottom */}
      <Meme
        slug={video.id}
        file={meme.file}
        width={meme.width}
        height={meme.height}
        style={{
          position: "absolute" as const,
          bottom: 0,
          left: "50%",
          transform: "translateX(-50%)",
          width: "70%",
          maxWidth: "400px",
          zIndex: 1,
        }}
      />
    </>
  );
}

function MemeVideo() {
  const T = 12; // base transition length in frames

  // Scene durations in frames (at 60fps)
  const s1Frames = Math.round(timeline.scenes.s1.length * 60);
  const s2Frames = Math.round(timeline.scenes.s2.length * 60);
  const s3Frames = Math.round(timeline.scenes.s3.length * 60);
  const s4Frames = Math.round(timeline.scenes.s4.length * 60);
  const s5Frames = Math.round(timeline.scenes.s5.length * 60);

  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      {/* Scene sequences with transitions */}
      <TransitionSeries>
        {[
          // Scene 1: bedroom background
          <TransitionSeries.Sequence key="s1" durationInFrames={s1Frames}>
            <MemeScene
              headline={script.scenes[0].headline}
              meme={{
                file: facts.memes[0].file,
                width: facts.memes[0].width,
                height: facts.memes[0].height,
              }}
              background="images/bedroom-at-night-computer-pixabay-5884606.jpg"
            />
          </TransitionSeries.Sequence>,

          // Scene 2: same bedroom background
          <TransitionSeries.Sequence key="s2" durationInFrames={s2Frames}>
            <MemeScene
              headline={script.scenes[1].headline}
              meme={{
                file: facts.memes[1].file,
                width: facts.memes[1].width,
                height: facts.memes[1].height,
              }}
              background="images/bedroom-at-night-computer-pixabay-5884606.jpg"
            />
          </TransitionSeries.Sequence>,

          <TransitionSeries.Transition
            key="t2"
            presentation={whip()}
            timing={linearTiming({ durationInFrames: T })}
          />,

          // Scene 3: same bedroom background
          <TransitionSeries.Sequence key="s3" durationInFrames={s3Frames}>
            <MemeScene
              headline={script.scenes[2].headline}
              meme={{
                file: facts.memes[2].file,
                width: facts.memes[2].width,
                height: facts.memes[2].height,
              }}
              background="images/bedroom-at-night-computer-pixabay-5884606.jpg"
            />
          </TransitionSeries.Sequence>,

          <TransitionSeries.Transition
            key="t3"
            presentation={zoomPunch()}
            timing={linearTiming({ durationInFrames: T })}
          />,

          // Scene 4: same bedroom background
          <TransitionSeries.Sequence key="s4" durationInFrames={s4Frames}>
            <MemeScene
              headline={script.scenes[3].headline}
              meme={{
                file: facts.memes[3].file,
                width: facts.memes[3].width,
                height: facts.memes[3].height,
              }}
              background="images/bedroom-at-night-computer-pixabay-5884606.jpg"
            />
          </TransitionSeries.Sequence>,

          <TransitionSeries.Transition
            key="t4"
            presentation={flash()}
            timing={linearTiming({ durationInFrames: T })}
          />,

          // Scene 5: coffee shop background
          <TransitionSeries.Sequence key="s5" durationInFrames={s5Frames}>
            <MemeScene
              headline={script.scenes[4].headline}
              meme={{
                file: facts.memes[4].file,
                width: facts.memes[4].width,
                height: facts.memes[4].height,
              }}
              background="images/coffee-shop-laptop-pixabay-2583442.jpg"
            />
          </TransitionSeries.Sequence>,
        ]}
      </TransitionSeries>

      {/* Music with louder volume - meme video has no voiceover */}
      <Music slug={script.slug} total={video.durationInFrames} voiceRanges={[]} level={0.55} />
    </AbsoluteFill>
  );
}
