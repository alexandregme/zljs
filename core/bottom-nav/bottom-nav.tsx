import { Icon } from "../icon";
import { Link } from "../next/link";
import { Text } from "../text";
import type { BottomNavProps } from "./bottom-nav.interface";
import { bottomNav } from "./bottom-nav.styles";

export const BottomNav = ({
  items,
  activeHref,
  navLabel = "Sections",
}: BottomNavProps) => {
  const navClass = bottomNav().base();

  return (
    <nav aria-label={navLabel} className={navClass}>
      {items.map((item) => {
        const active = item.href === activeHref;
        const highlight = item.highlight ?? false;
        // A highlighted tab stays lit on any page.
        const linkColor = active || highlight ? "primary" : "none";
        const styles = bottomNav({ active, highlight });
        const iconClass = styles.icon();
        const glyphClass = styles.glyph();

        return (
          <Link
            key={item.href}
            href={item.href}
            variant="tab"
            color={linkColor}
            active={active}
          >
            <span className={iconClass}>
              <span className={glyphClass}>
                <Icon name={item.icon} size="lg" />
              </span>
            </span>
            <Text as="span" variant="caption">
              {item.label}
            </Text>
          </Link>
        );
      })}
    </nav>
  );
};
