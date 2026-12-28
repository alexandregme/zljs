"use client";
import { SuggestFeatureModal } from "../suggest-feature-modal";
import { Sidebar } from "../../../../core/sidebar";
import { TopNav } from "../../../../core/top-nav";
import type { NavigationProps } from "./navigation.interface";
import { useIsDesktop } from "../../hooks";

export const Navigation = ({
  mode = "auto",
  sections,
  user,
  activeHref,
  defaultCollapsed,
  collapseLabel,
  expandLabel,
  homeHref,
  homeLabel,
  navLabel,
  menuLabel,
  accountLabel,
  suggest,
  theme,
  share,
  install,
  logout,
  onLogout,
}: NavigationProps) => {
  const fitsSidebar = useIsDesktop();
  const desktop = mode === "auto" ? fitsSidebar : mode === "desktop";
  // The modal is here, not in the button: the sidebar and the top bar swap
  // when the screen crosses the width, and the modal would leave with the one
  // that had it, losing what the user wrote.
  const suggestButton = { ...suggest, modal: false };
  const suggestModal = <SuggestFeatureModal {...suggest} />;

  // On the server the width is unknown. Nothing is better than the wrong one,
  // which would show and then swap.
  if (desktop === null) {
    return null;
  }

  if (desktop) {
    return (
      <>
        <Sidebar
          sections={sections}
          user={user}
          activeHref={activeHref}
          defaultCollapsed={defaultCollapsed}
          collapseLabel={collapseLabel}
          expandLabel={expandLabel}
          homeHref={homeHref}
          homeLabel={homeLabel}
          navLabel={navLabel}
          suggest={suggestButton}
          theme={theme}
          share={share}
          logout={logout}
          onLogout={onLogout}
        />
        {suggestModal}
      </>
    );
  }

  return (
    <>
      <TopNav
        sections={sections}
        user={user}
        activeHref={activeHref}
        homeHref={homeHref}
        homeLabel={homeLabel}
        navLabel={navLabel}
        menuLabel={menuLabel}
        accountLabel={accountLabel}
        suggest={suggestButton}
        theme={theme}
        share={share}
        install={install}
        logout={logout}
        onLogout={onLogout}
      />
      {suggestModal}
    </>
  );
};
