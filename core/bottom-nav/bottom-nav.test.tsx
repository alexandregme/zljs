import { fireEvent, render, screen } from "@testing-library/react";
import { MockRouteProvider } from "@test-utils";
import { BottomNav } from "@zljs/core";
import type { BottomNavItem } from "@zljs/core";

const ITEMS: BottomNavItem[] = [
  { icon: "ListChecks", label: "Orders", href: "/orders" },
  { icon: "Map", label: "Map", href: "/map" },
  { icon: "Navigation", label: "Route", href: "/route", highlight: true },
];

const ITEMS_WITHOUT_HIGHLIGHT: BottomNavItem[] = ITEMS.map(
  ({ icon, label, href }) => ({ icon, label, href }),
);

// The box of the icon of a tab, which takes the backgrounds, and the span
// inside it, around the icon, which moves.
const iconBoxOf = (link: HTMLElement) => link.firstElementChild;
const glyphOf = (link: HTMLElement) =>
  link.firstElementChild?.firstElementChild;

describe("<BottomNav /> - Default Props", () => {
  it("renders <BottomNav /> correctly", () => {
    render(<BottomNav items={ITEMS_WITHOUT_HIGHLIGHT} />);
    const nav = screen.getByRole("navigation", { name: "Sections" });
    const links = screen.getAllByRole("link");

    expect(nav).toBeInTheDocument();
    expect(links).toHaveLength(3);
    expect(screen.getByRole("link", { name: "Orders" })).toHaveAttribute(
      "href",
      "/orders",
    );
    expect(screen.getByRole("link", { name: "Map" })).toHaveAttribute(
      "href",
      "/map",
    );
    expect(screen.getByRole("link", { name: "Route" })).toHaveAttribute(
      "href",
      "/route",
    );
  });

  it("renders <BottomNav /> without its optional props by default", () => {
    render(
      <MockRouteProvider>
        <BottomNav items={ITEMS_WITHOUT_HIGHLIGHT} />
      </MockRouteProvider>,
    );
    const link = screen.getByRole("link", { name: "Orders" });

    expect(link).not.toHaveAttribute("aria-current");
    expect(() => fireEvent.click(link)).not.toThrow();
  });
});

describe("<BottomNav /> - Custom Props", () => {
  it("renders <BottomNav /> with all its props", () => {
    render(
      <BottomNav items={ITEMS} activeHref="/map" navLabel="App sections" />,
    );
    const nav = screen.getByRole("navigation", { name: "App sections" });
    const route = screen.getByRole("link", { name: "Route" });

    expect(nav).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Map" })).toHaveAttribute(
      "aria-current",
      "page",
    );
    expect(route).not.toHaveAttribute("aria-current");
    expect(screen.getByRole("link", { name: "Orders" })).not.toHaveAttribute(
      "aria-current",
    );
  });
});

describe("<BottomNav /> - Styles", () => {
  it("renders <BottomNav /> with each tab a link of variant tab with a real focus outline", () => {
    render(<BottomNav items={ITEMS_WITHOUT_HIGHLIGHT} />);
    const link = screen.getByRole("link", { name: "Orders" });

    expect(link).toHaveClass("flex-col", "focus-visible:outline-2");
    expect(link).not.toHaveClass("focus:outline-none");
  });

  it("renders <BottomNav /> with an inactive tab in the inherited color, with a hover", () => {
    render(<BottomNav items={ITEMS_WITHOUT_HIGHLIGHT} />);
    const link = screen.getByRole("link", { name: "Orders" });
    const icon = iconBoxOf(link);

    expect(link).toHaveClass("hover:text-zl-text");
    expect(icon).toHaveClass("group-hover:bg-neutral-500/20");
    expect(link.className).not.toContain("text-zl-primary");
    expect(icon).not.toHaveClass("bg-zl-primary/15");
  });

  it("renders <BottomNav /> with the active tab in primary, with a background behind its icon", () => {
    render(<BottomNav items={ITEMS_WITHOUT_HIGHLIGHT} activeHref="/map" />);
    const link = screen.getByRole("link", { name: "Map" });
    const icon = iconBoxOf(link);

    expect(link).toHaveClass("text-zl-primary");
    expect(icon).toHaveClass("bg-zl-primary/15");
    expect(icon).not.toHaveClass("group-hover:bg-neutral-500/20");
  });

  it("renders <BottomNav /> with a highlighted tab in primary, its icon bouncing", () => {
    render(<BottomNav items={ITEMS} />);
    const link = screen.getByRole("link", { name: "Route" });

    expect(link).toHaveClass("text-zl-primary");
    expect(glyphOf(link)).toHaveClass(
      "animate-bounce",
      "motion-reduce:animate-none",
    );
    expect(iconBoxOf(link)).not.toHaveClass("animate-bounce");
    expect(glyphOf(screen.getByRole("link", { name: "Map" }))).not.toHaveClass(
      "animate-bounce",
    );
  });
});
