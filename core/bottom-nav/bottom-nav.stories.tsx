import type { Meta, StoryObj } from "@storybook/react-vite";
import type { BottomNavItem } from "@zljs/core";
import { focusOutlineContrast, hoverTextContrast } from "@test-utils";
import { expect } from "storybook/test";
import { BottomNav } from "./bottom-nav";

export default {
  title: "Components/BottomNav",
  component: BottomNav,
  tags: ["autodocs"],
  parameters: {
    docs: { toc: true },
  },
  // As wide as a phone, where the bar lives.
  decorators: [
    (Story) => (
      <div className="w-[360px]">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof BottomNav>;

const items: BottomNavItem[] = [
  { icon: "ListChecks", label: "Orders", href: "/orders" },
  { icon: "Package", label: "Products", href: "/products" },
  { icon: "Map", label: "Map", href: "/map" },
  { icon: "Route", label: "Routes", href: "/routes" },
];

// The bar of ruralissima-entregas with a route on the street: six tabs, the
// route lit in the middle, where the thumb finds it.
const highlightedItems: BottomNavItem[] = [
  { icon: "ListChecks", label: "Orders", href: "/orders" },
  { icon: "Package", label: "Products", href: "/products" },
  { icon: "Map", label: "Map", href: "/map" },
  { icon: "Navigation", label: "Route", href: "/route", highlight: true },
  { icon: "Route", label: "Routes", href: "/routes" },
  { icon: "Warehouse", label: "Packing", href: "/packing" },
];

const nameOf = (link: HTMLElement) => link.textContent;

// An active or highlighted tab has no hover to check: it is already lit.
const expectTabsToHoldContrast = async (canvasElement: HTMLElement) => {
  const links = Array.from(canvasElement.querySelectorAll<HTMLElement>("a"));
  const lowFocusContrast = links
    .filter((link) => focusOutlineContrast(link) < 3)
    .map(nameOf);
  const lowHoverContrast = links
    .filter((link) => !link.className.includes("text-zl-primary"))
    .filter((link) => hoverTextContrast(link) < 4.5)
    .map(nameOf);

  await expect(lowFocusContrast).toEqual([]);
  await expect(lowHoverContrast).toEqual([]);
};

type Story = StoryObj<typeof BottomNav>;

export const Playground: Story = {
  parameters: {
    docs: {
      description: {
        story:
          "A bar of tabs at the bottom of the screen, in reach of the thumb, for an app that runs installed on a phone, where there is no back button: each tab is a page, its icon over its label, all as wide. It takes the same `icon`, `label` and `href` as the links of `Sidebar` and `TopNav`. It is not fixed to the screen: put it last in a column as tall as the screen (`flex h-dvh flex-col`), under the page, which scrolls in what is left (`min-h-0 flex-1 overflow-y-auto`). The safe area of a phone is inside each tab, so the strip under them takes the tap too.",
      },
    },
  },
  args: {
    items,
  },
};

export const States: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'Pass the path of the current page in `activeHref`: its tab turns primary, with a soft background behind its icon, so it doesn\'t rely on color alone, and gets `aria-current="page"`. The other tabs show a translucent background behind the icon on hover, which works on a light or a dark surface. An item with `highlight` stays lit in primary on any page, and its icon bounces, such as a tab that only shows while something runs (here `Route`, in the middle, where the thumb finds it); only the icon moves, so the background behind it stays still, and the motion stops when the phone asks to reduce motion. It is only visual: when it means something, say it in the page too. `navLabel` is the accessible name of the navigation, `"Sections"` by default: pass it in the language of the app, and give each navigation of a page its own name.',
      },
    },
  },
  args: {
    items: highlightedItems,
    activeHref: "/map",
  },
  play: async ({ canvas, canvasElement }) => {
    await expect(canvas.getByRole("link", { name: "Map" })).toHaveAttribute(
      "aria-current",
      "page",
    );
    await expectTabsToHoldContrast(canvasElement);
  },
};
