import { viewport } from ".";

describe("viewport", () => {
  it("draws the page under the safe areas of a phone, so TopNav and BottomNav can pad them", () => {
    expect(viewport.viewportFit).toBe("cover");
  });

  it("takes the width of the device, with no zoom at the start", () => {
    expect(viewport.width).toBe("device-width");
    expect(viewport.initialScale).toBe(1);
  });
});
