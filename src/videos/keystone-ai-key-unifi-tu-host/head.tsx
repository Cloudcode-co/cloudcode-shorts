import { BRAND_SPACE, SAFE } from "../../kit";
import { C, label } from "./palette";
import { enter, useIn } from "./draw";

// The scene headline. `brand` leaves the lockup's box clear on the opening shot.
// `color` lets a moment trade the white headline for the accent colour.
export const Headline: React.FC<{
  children: React.ReactNode;
  delay?: number;
  color?: string;
  brand?: boolean;
  size?: number;
}> = ({ children, delay = 0, color = C.line, brand = false, size = 76 }) => {
  const p = useIn(delay, 14);
  return (
    <div
      style={{
        position: "absolute",
        left: SAFE.left,
        right: SAFE.right,
        top: SAFE.top + (brand ? BRAND_SPACE : 0),
        ...enter(p, 18),
      }}
    >
      <div
        style={{
          fontFamily: label,
          fontWeight: 700,
          fontSize: size,
          lineHeight: 1.02,
          letterSpacing: "0.01em",
          color,
          textWrap: "balance",
        }}
      >
        {children}
      </div>
    </div>
  );
};

// Small technical tag under the headline, like a drawing's part number.
export const Kicker: React.FC<{
  children: React.ReactNode;
  delay?: number;
  color?: string;
  top?: number;
}> = ({ children, delay = 8, color = C.accent, top = SAFE.top + 138 }) => {
  const p = useIn(delay, 12);
  return (
    <div
      style={{
        position: "absolute",
        left: SAFE.left,
        top,
        ...enter(p, 12),
        fontFamily: label,
        fontWeight: 600,
        fontSize: 34,
        letterSpacing: "0.14em",
        color,
      }}
    >
      {children}
    </div>
  );
};
