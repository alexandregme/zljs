import type { ReactNode } from "react";
import type { IconName, IconRotation } from "../icon/icon.interface";
import type { SemanticColor, Size } from "../types";

export type ButtonVariant = "default" | "icon" | "link";

export type ButtonColor = SemanticColor | "ghost";

export interface ButtonProps {
  children?: ReactNode;
  type?: "button" | "submit" | "reset";
  variant?: ButtonVariant;
  color?: ButtonColor;
  size?: Size;
  fullWidth?: boolean;
  icon?: IconName;
  iconPosition?: "left" | "right";
  /**
   * Turns the icon, as `rotate` of `Icon` does: for a button that opens and
   * closes something, the same icon turns instead of being swapped.
   */
  iconRotate?: IconRotation;
  disabled?: boolean;
  "aria-label"?: string;
  /** For a button that opens and closes something, such as a menu. */
  "aria-expanded"?: boolean;
  /**
   * For a button that stays on, such as the chosen one of a group. `ghost`
   * draws it with a background.
   */
  "aria-pressed"?: boolean;
  onClick?: () => void;
}
