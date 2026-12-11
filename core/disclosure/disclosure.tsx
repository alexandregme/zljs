import { useState } from "react";
import { Icon } from "../icon";
import type { DisclosureProps } from "./disclosure.interface";
import { disclosure } from "./disclosure.styles";

// The native details element: the browser opens and closes it, handles the
// keyboard and tells screen readers the state. The component only follows
// it, through the toggle event, to turn the chevron.
export const Disclosure = ({
  children,
  summary,
  defaultOpen = false,
  variant = "plain",
}: DisclosureProps) => {
  const [open, setOpen] = useState(defaultOpen);
  const { base, summary: summaryClass, content } = disclosure({ variant });

  const followToggle = (event: React.SyntheticEvent<HTMLDetailsElement>) => {
    setOpen(event.currentTarget.open);
  };

  return (
    <details className={base()} open={defaultOpen} onToggle={followToggle}>
      <summary data-testid="disclosure-summary" className={summaryClass()}>
        <Icon name="ChevronRight" size="sm" rotate={open ? 90 : 0} />
        {summary}
      </summary>
      <div data-testid="disclosure-content" className={content()}>
        {children}
      </div>
    </details>
  );
};
