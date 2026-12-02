import { tv } from "tailwind-variants";

export const roundStep = tv({
  slots: {
    base: "flex flex-col gap-4",
    question: "flex flex-col gap-2",
    actions: "flex items-center justify-end gap-2",
  },
});
