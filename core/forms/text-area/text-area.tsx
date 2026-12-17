import { useId } from "react";
import type { TextAreaProps } from "./text-area.interface";
import { Error } from "../error";
import { wrapper, label, textarea } from "./text-area.styles";

export const TextArea = ({
  label: labelText,
  "aria-label": ariaLabel,
  name,
  placeholder,
  autoComplete,
  value,
  rows = 3,
  error,
  disabled,
  required,
  onChange,
  onBlur,
  onKeyDown,
  "aria-invalid": ariaInvalidProp,
  "aria-describedby": ariaDescribedByProp,
  ref,
}: TextAreaProps) => {
  const id = useId();
  const errorId = `${id}-error`;
  const ariaInvalid = error ? true : ariaInvalidProp;
  const describedBy = error ? errorId : ariaDescribedByProp;
  const wrapperClass = wrapper();
  const labelClass = label();
  const textareaClass = textarea();

  return (
    <div className={wrapperClass}>
      {labelText && (
        <label htmlFor={id} className={labelClass}>
          {labelText}
        </label>
      )}
      <textarea
        ref={ref}
        id={id}
        name={name}
        placeholder={placeholder}
        autoComplete={autoComplete}
        value={value}
        rows={rows}
        disabled={disabled}
        required={required}
        onChange={onChange}
        onBlur={onBlur}
        onKeyDown={onKeyDown}
        aria-label={ariaLabel}
        aria-invalid={ariaInvalid}
        aria-describedby={describedBy}
        className={textareaClass}
      />
      {error && <Error id={errorId} message={error} />}
    </div>
  );
};
