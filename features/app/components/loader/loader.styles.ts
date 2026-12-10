import { tv } from "tailwind-variants";

export const loader = tv({
  slots: {
    // `z-60`: it blocks the whole screen while the app fetches, an open modal
    // (`z-50`) included. The spinner takes the `primary` color, which holds
    // 3:1 over the overlay on a light page.
    base: "flex flex-col gap-2 fixed inset-0 justify-center items-center bg-black/20 text-zl-primary z-60",
    // The text under the spinner, in the color of the text, which holds 4.5:1
    // over the overlay, as `primary` doesn't.
    label: "text-zl-text",
  },
});
