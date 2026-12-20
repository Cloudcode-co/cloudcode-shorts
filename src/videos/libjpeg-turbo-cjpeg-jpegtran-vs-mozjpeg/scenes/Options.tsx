import { useCurrentFrame } from "remotion";
import { Confetti, OptionButton, type ButtonState } from "../set";

const LETTERS = ["A", "B", "C", "D"];

// The four answer buttons stacked in the middle. They enter one by one (a
// stagger of `gap` frames), then at `revealAt` the correct one lights green and
// the wrong ones dim and shake, with a confetti burst over the whole frame.
export const Options: React.FC<{
  options: string[];
  correct: number;
  revealAt: number;
  gap?: number;
  firstDelay?: number;
  compact?: boolean;
}> = ({ options, correct, revealAt, gap = 8, firstDelay = 14, compact = false }) => {
  const frame = useCurrentFrame();
  return (
    <>
      {options.map((label, i) => (
        <OptionButton
          key={label}
          letter={LETTERS[i]}
          label={label}
          delay={firstDelay + i * gap}
          state={(i === correct ? "correct" : "wrong") as ButtonState}
          revealAt={revealAt}
          compact={compact}
        />
      ))}
      {frame >= revealAt && <Confetti at={revealAt} />}
    </>
  );
};
