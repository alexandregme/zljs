import { tv } from "tailwind-variants";

// `size-fit`: the box that spins is as big as the icon. A flex column
// stretches its children, and a box as wide as the screen made the icon
// circle the whole screen.
export const spinner = tv({
  base: "inline-flex size-fit animate-spin",
});
