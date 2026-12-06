import type { Viewport } from "next";

/**
 * The viewport of an app, for its root layout. `viewportFit: "cover"` draws
 * the page under the safe areas of a phone, such as the notch and the home
 * indicator of an iPhone: without it, they measure 0, and `TopNav` and
 * `BottomNav` lose the room they keep for them.
 */
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};
