import type { CSSProperties } from "react";
import { tv } from "tailwind-variants";

// Sonner's CSS has no layer, so it beats Tailwind's unless the class is important.
const focusOutline =
  "focus-visible:outline-2! focus-visible:outline-offset-2! focus-visible:outline-current!";

export const toaster = tv({
  slots: {
    toast: focusOutline,
    closeButton: focusOutline,
    // Sonner pushes its own action button to the end; this does the same for ours.
    copyButton: "ms-auto shrink-0",
  },
});

// The colors are written out so Tailwind finds these theme values in the source.
// An open modal turns off the clicks of the page around it, through the body;
// the toasts turn them back on, so their buttons work over a modal.
export const toasterColors = {
  pointerEvents: "auto",
  "--success-text": "var(--color-zl-success-strong)",
  "--success-bg":
    "color-mix(in oklab, var(--color-zl-success) 15%, var(--color-zl-surface))",
  "--success-border":
    "color-mix(in oklab, var(--color-zl-success) 30%, var(--color-zl-surface))",
  "--info-text": "var(--color-zl-info-strong)",
  "--info-bg":
    "color-mix(in oklab, var(--color-zl-info) 15%, var(--color-zl-surface))",
  "--info-border":
    "color-mix(in oklab, var(--color-zl-info) 30%, var(--color-zl-surface))",
  "--warning-text": "var(--color-zl-warning-strong)",
  "--warning-bg":
    "color-mix(in oklab, var(--color-zl-warning) 15%, var(--color-zl-surface))",
  "--warning-border":
    "color-mix(in oklab, var(--color-zl-warning) 30%, var(--color-zl-surface))",
  "--error-text": "var(--color-zl-danger-strong)",
  "--error-bg":
    "color-mix(in oklab, var(--color-zl-danger) 15%, var(--color-zl-surface))",
  "--error-border":
    "color-mix(in oklab, var(--color-zl-danger) 30%, var(--color-zl-surface))",
} as CSSProperties;
