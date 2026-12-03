import type { InstallAppButtonProps } from "../../features/app/components/install-app-button";
import type { ThemeToggleProps } from "../../features/app/components/theme-toggle";
import type { ShareAppButtonProps } from "../../features/app/components/share-app-button";
import type { SuggestFeatureButtonProps } from "../../features/app/components/suggest-feature-button";
import type { SignOutButtonProps } from "../../features/auth/components/sign-out";
import type { SidebarSection, SidebarUser } from "../sidebar";

export interface TopNavProps {
  /**
   * The same sections `Sidebar` takes. The menu button opens them. With no
   * link in any section, the menu button isn't shown.
   */
  sections: SidebarSection[];
  /** The same user `Sidebar` takes. The account button shows it. */
  user: SidebarUser;
  activeHref?: string;
  homeHref?: string | false;
  homeLabel?: string;
  /** The accessible name of the navigation the menu button opens. */
  navLabel?: string;
  /** The accessible name of the menu button. */
  menuLabel?: string;
  /** The accessible name of the account button. */
  accountLabel?: string;
  /**
   * The button that asks the user for a feature, the last link of the app in
   * the account panel, over the theme buttons: its texts and `onNext`, which gets
   * each round of questions. It is always shown. Without `onNext` the idea is
   * sent nowhere, so pass it to receive the suggestion.
   */
  suggest?: Partial<Omit<SuggestFeatureButtonProps, "iconOnly" | "size">>;
  /**
   * The texts of the theme buttons, in a block of their own in the account
   * panel, under the links of the app and over the user: `label`, the name of
   * the group, and `systemLabel`, `lightLabel` and
   * `darkLabel`, the name of each theme.
   */
  theme?: Partial<Omit<ThemeToggleProps, "iconOnly" | "size">>;
  /**
   * The share button, the first line of the account panel:
   * its texts (`label`, `copiedMessage` and `errorMessage`) and what goes with
   * the address of the app (`title` and `text`).
   */
  share?: Partial<Omit<ShareAppButtonProps, "iconOnly" | "size">>;
  /**
   * The texts of the install button and of the modal with its steps: `label`,
   * `instructionsTitle` and `instructions`. The button has its own line over the
   * user and the logout button, only in a browser that can put the app on the
   * home screen.
   */
  install?: Partial<
    Pick<InstallAppButtonProps, "label" | "instructionsTitle" | "instructions">
  >;
  /**
   * The texts of the logout button and of the modal it opens: `label`,
   * `confirmTitle`, `confirmLabel`, `cancelLabel` and `errorMessage`.
   */
  logout?: Omit<SignOutButtonProps, "onSignOut" | "size">;
  /**
   * Logs the user out. It is called when the user confirms in the modal, never
   * on the first tap. A rejected promise shows the error toast.
   */
  onLogout: () => void | Promise<void>;
}
