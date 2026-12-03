import type { ThemeToggleProps } from "../../features/app/components/theme-toggle";
import type { ShareAppButtonProps } from "../../features/app/components/share-app-button";
import type { SuggestFeatureButtonProps } from "../../features/app/components/suggest-feature-button";
import type { SignOutButtonProps } from "../../features/auth/components/sign-out";
import type { IconName } from "../icon/icon.interface";

export interface SidebarItem {
  icon: IconName;
  label: string;
  href: string;
}

export interface SidebarSection {
  items: SidebarItem[];
}

export interface SidebarUser {
  name: string;
  email: string;
}

export interface SidebarProps {
  sections: SidebarSection[];
  user: SidebarUser;
  activeHref?: string;
  defaultCollapsed?: boolean;
  collapseLabel: string;
  /** The accessible name of the collapse button while collapsed. */
  expandLabel?: string;
  homeHref?: string | false;
  homeLabel?: string;
  /** The accessible name of the navigation. */
  navLabel?: string;
  /**
   * The button that asks the user for a feature, under the share button: its
   * texts and `onNext`, which gets each round of questions. It is always
   * shown. Without `onNext` the idea is sent nowhere, so pass it to receive
   * the suggestion.
   */
  suggest?: Partial<Omit<SuggestFeatureButtonProps, "iconOnly" | "size">>;
  /**
   * The texts of the theme buttons, in a block of their own under the links
   * of the app, over the user: `label`, the name
   * of the group, and `systemLabel`, `lightLabel` and `darkLabel`, the name of
   * each theme. Collapsed, the three become one button that goes to the next
   * theme on each click.
   */
  theme?: Partial<Omit<ThemeToggleProps, "iconOnly" | "size">>;
  /**
   * The share button, the first link of the app, over the suggest button: its texts (`label`, `copiedMessage` and
   * `errorMessage`) and what goes with the address of the app (`title` and
   * `text`).
   */
  share?: Partial<Omit<ShareAppButtonProps, "iconOnly" | "size">>;
  /**
   * The texts of the logout button and of the modal it opens: `label`,
   * `confirmTitle`, `confirmLabel`, `cancelLabel` and `errorMessage`.
   */
  logout?: Omit<SignOutButtonProps, "onSignOut">;
  /**
   * Logs the user out. It is called when the user confirms in the modal, never
   * on the first click. A rejected promise shows the error toast.
   */
  onLogout: () => void | Promise<void>;
}
