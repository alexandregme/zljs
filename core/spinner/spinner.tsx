import type { SpinnerProps } from "./spinner.interface";
import { Icon } from "../icon";
import { spinnerIcons } from "./spinner.const";
import { spinner } from "./spinner.styles";

const DEFAULT_LABEL = "Loading";

export const Spinner = ({
  variant = "circle",
  size = "md",
  label,
}: SpinnerProps) => {
  // An empty label would leave the status with no name.
  const name = label?.trim() || DEFAULT_LABEL;

  return (
    <span
      data-testid="spinner"
      role="status"
      aria-label={name}
      className={spinner()}
    >
      <Icon name={spinnerIcons[variant]} size={size} />
    </span>
  );
};
