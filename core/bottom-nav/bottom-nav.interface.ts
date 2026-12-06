import type { SidebarItem } from "../sidebar";

export interface BottomNavItem extends SidebarItem {
  /**
   * Lights the tab up whatever the page, and its icon bounces, such as a tab
   * that only shows while something runs. It is only visual: when it means
   * something, say it in the page too.
   */
  highlight?: boolean;
}

export interface BottomNavProps {
  /** One tab each, in a column as wide as the others. */
  items: BottomNavItem[];
  /** The `href` of the current page: its tab is lit and gets `aria-current`. */
  activeHref?: string;
  /** The accessible name of the navigation. */
  navLabel?: string;
}
