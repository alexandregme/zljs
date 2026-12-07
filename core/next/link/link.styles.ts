import { tv } from "tailwind-variants";
import type { SemanticColor } from "../../types";

export const link = tv({
  // outline-current draws the focus in the text color.
  base: "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current",
  variants: {
    variant: {
      // The invisible ::after grows the touch target to 44px without changing the layout.
      inline:
        "relative rounded-sm underline underline-offset-2 hover:decoration-2 after:absolute after:top-1/2 after:left-1/2 after:h-11 after:w-full after:min-w-11 after:-translate-x-1/2 after:-translate-y-1/2",
      // A row of a menu. The translucent backgrounds work on a light or a dark surface.
      nav: "flex h-10 items-center gap-2 overflow-hidden rounded-md px-3 whitespace-nowrap transition-colors",
      // A tab of a bar at the bottom of the screen: the icon over the label, at
      // least 64px tall. The safe area of a phone is inside the link, so the
      // strip under the tabs takes the tap too. The outline is drawn inside,
      // because the tabs touch each other and the bottom of the screen.
      tab: "group flex min-h-16 flex-col items-center justify-center gap-0.5 px-2 pt-1 pb-[calc(0.25rem+env(safe-area-inset-bottom))] transition-colors focus-visible:-outline-offset-2",
    },
    active: {
      true: "",
      false: "",
    },
    color: {
      primary: "text-zl-primary hover:text-zl-primary-strong",
      success: "text-zl-success hover:text-zl-success-strong",
      danger: "text-zl-danger hover:text-zl-danger-strong",
      warning: "text-zl-warning hover:text-zl-warning-strong",
      info: "text-zl-info hover:text-zl-info-strong",
      muted: "text-zl-muted hover:text-zl-muted-strong",
      none: "",
    } satisfies Record<SemanticColor, string>,
  },
  compoundVariants: [
    { variant: "nav", active: true, class: "bg-neutral-500/30" },
    { variant: "nav", active: false, class: "hover:bg-neutral-500/20" },
    // With no color, a tab inherits a soft text, which turns to the text color on hover.
    { variant: "tab", color: "none", class: "hover:text-zl-text" },
  ],
  defaultVariants: {
    variant: "inline",
    active: false,
    color: "primary",
  },
});
