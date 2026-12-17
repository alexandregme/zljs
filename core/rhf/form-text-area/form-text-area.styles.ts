import { tv } from "tailwind-variants";

export const formTextArea = tv({
  slots: {
    base: "flex flex-col gap-1",
    // The line under the field: the error at the left, the count at the right.
    footer: "flex items-baseline gap-2",
    count: "ml-auto shrink-0 text-xs text-zl-text-soft",
  },
  variants: {
    invalid: { true: { count: "text-zl-danger" } },
  },
});
