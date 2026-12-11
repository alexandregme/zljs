import { tv } from "tailwind-variants";
import { semanticTextColors } from "../types/colors";

// A box of its own that never shrinks: in a flex row the icon keeps its
// size, and what is around it doesn't move when it changes or turns.
export const icon = tv({
  base: "inline-flex shrink-0 transition-transform motion-reduce:transition-none",
  variants: {
    color: semanticTextColors,
    rotate: {
      0: "",
      90: "rotate-90",
      180: "rotate-180",
      // A quarter back, not three forward: from 0 the turn stays short.
      270: "-rotate-90",
    },
  },
  defaultVariants: {
    rotate: 0,
  },
});
