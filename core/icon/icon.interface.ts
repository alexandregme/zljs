import type { SemanticColor, Size } from "../types";
import type { iconNames } from "./icon.const";

export type IconName = (typeof iconNames)[number];

/** The sizes every component has, and `xl` for an icon that stands alone. */
export type IconSize = Size | "xl";

/**
 * How far the icon turns, clockwise: an open or closed state. `270` is a
 * quarter back, so going between `0` and `270` is a short turn.
 */
export type IconRotation = 0 | 90 | 180 | 270;

export interface IconProps {
  name: IconName;
  size?: IconSize;
  color?: SemanticColor;
  /**
   * Turns the icon, with a short transition, instead of swapping it for
   * another: a chevron that opens a section, say. `0` by default.
   */
  rotate?: IconRotation;
  "aria-label"?: string;
}
