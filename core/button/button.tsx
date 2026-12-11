import type { ButtonProps } from "./button.interface";
import { Icon } from "../icon";
import { button } from "./button.styles";

export const Button = ({
  children,
  type = "button",
  variant: variantProp,
  color = "primary",
  size = "md",
  fullWidth = false,
  icon,
  iconPosition = "left",
  iconRotate = 0,
  disabled = false,
  "aria-label": ariaLabel,
  "aria-expanded": ariaExpanded,
  "aria-pressed": ariaPressed,
  onClick,
}: ButtonProps) => {
  const isIconOnly = icon && !children;
  const variant = variantProp ?? (isIconOnly ? "icon" : "default");

  const renderContent = () => {
    if (!icon) {
      return children;
    }

    const iconElement = <Icon name={icon} size={size} rotate={iconRotate} />;

    if (isIconOnly) {
      return iconElement;
    }

    return iconPosition === "left" ? (
      <>
        {iconElement}
        {children}
      </>
    ) : (
      <>
        {children}
        {iconElement}
      </>
    );
  };

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      aria-label={ariaLabel}
      aria-expanded={ariaExpanded}
      aria-pressed={ariaPressed}
      className={button({
        variant,
        color: variant === "icon" && color !== "ghost" ? "none" : color,
        size,
        fullWidth,
      })}
    >
      {renderContent()}
    </button>
  );
};
