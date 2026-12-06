import { tv } from "tailwind-variants";

export const bottomNav = tv({
  slots: {
    // A bar under the page, as `TopNav` is over it: the same surface, line and
    // text, with one column per tab, all as wide. It is not fixed to the
    // screen: it goes last in a column as tall as the screen, so the page
    // scrolling above it knows its own height.
    base: "grid shrink-0 auto-cols-fr grid-flow-col border-t border-zl-border bg-zl-surface text-zl-text-soft",
    // The box of the icon, which marks the active tab with more than its color.
    icon: "flex h-8 w-14 items-center justify-center rounded-full transition-colors",
    // What moves on a highlighted tab: only the icon, so the background of the
    // box, on hover or on the active tab, stays still.
    glyph: "flex",
  },
  variants: {
    active: {
      // The soft color of `Tag`, behind an icon in the color itself.
      true: { icon: "bg-zl-primary/15" },
      // The translucent hover of a `nav` link, which works on a light or a dark surface.
      false: { icon: "group-hover:bg-neutral-500/20" },
    },
    // A highlighted tab bounces its icon. Reduce Motion stops it.
    highlight: {
      true: { glyph: "animate-bounce motion-reduce:animate-none" },
    },
  },
  defaultVariants: {
    active: false,
    highlight: false,
  },
});
