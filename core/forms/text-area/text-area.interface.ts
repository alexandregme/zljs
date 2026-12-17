import type {
  ChangeEvent,
  FocusEvent,
  HTMLInputAutoCompleteAttribute,
  KeyboardEvent,
  Ref,
} from "react";

type TextAreaName =
  | { label: string; "aria-label"?: string }
  | { label?: undefined; "aria-label": string };

export type TextAreaProps = TextAreaName & {
  name?: string;
  placeholder?: string;
  autoComplete?: HTMLInputAutoCompleteAttribute;
  value?: string;
  rows?: number;
  error?: string;
  disabled?: boolean;
  required?: boolean;
  onChange?: (event: ChangeEvent<HTMLTextAreaElement>) => void;
  onBlur?: (event: FocusEvent<HTMLTextAreaElement>) => void;
  onKeyDown?: (event: KeyboardEvent<HTMLTextAreaElement>) => void;
  /** Marks the field invalid, with a red border, when the caller shows the error itself. */
  "aria-invalid"?: boolean;
  /** The ids of the texts that describe the field, when the caller shows them itself. */
  "aria-describedby"?: string;
  ref?: Ref<HTMLTextAreaElement>;
};
