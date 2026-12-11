import { tv } from "tailwind-variants";

export const disclosure = tv({
  slots: {
    base: "w-full",
    // outline-current: the summary has no color of its own, so the outline follows the text around it.
    // list-none and the webkit rule hide the native marker: it swaps a narrow
    // glyph for a wider one when it opens, and the summary jumped sideways.
    summary:
      "flex cursor-pointer list-none items-center gap-2 rounded-sm py-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current [&::-webkit-details-marker]:hidden",
    content: "pt-2",
  },
  variants: {
    variant: {
      plain: {},
      outlined: {
        base: "rounded-lg border border-zl-border bg-zl-surface p-3",
      },
    },
  },
  defaultVariants: {
    variant: "plain",
  },
});
