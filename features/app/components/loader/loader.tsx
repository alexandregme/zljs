"use client";

import { useAppStore } from "../../state";
import { Spinner } from "../../../../core/spinner";
import { Text } from "../../../../core/text";
import type { LoaderProps } from "./loader.interface";
import { loader } from "./loader.styles";

export const Loader = ({ label }: LoaderProps) => {
  const fetching = useAppStore((s) => s.fetching);
  const styles = loader();
  const baseClass = styles.base();
  const labelClass = styles.label();
  const text = label?.trim();

  if (!fetching) return null;

  // The spinner already announces the label as its name: the text that shows
  // is hidden from screen readers, so they don't read it twice.
  return (
    <div className={baseClass}>
      <Spinner size="lg" label={label} />
      {text && (
        <span className={labelClass} aria-hidden="true">
          <Text as="span" variant="caption">
            {text}
          </Text>
        </span>
      )}
    </div>
  );
};
