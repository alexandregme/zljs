import { useId } from "react";
import { useFormContext, useWatch } from "react-hook-form";
import { Error } from "../../forms/error";
import { TextArea } from "../../forms/text-area";
import type { FormTextAreaProps } from "./form-text-area.interface";
import { formTextArea } from "./form-text-area.styles";

/**
 * A `TextArea` registered in the form around it. The form knows the text and
 * its error, so this shows the line under the field: the error from the
 * form's schema at the left, and the count of `maxLength` at the right.
 */
export const FormTextArea = ({
  name,
  label,
  placeholder,
  rows,
  maxLength,
  disabled,
}: FormTextAreaProps) => {
  const id = useId();
  const errorId = `${id}-error`;
  const countId = `${id}-count`;
  const {
    register,
    control,
    formState: { errors },
  } = useFormContext();
  // The text in the form, from its default values on.
  const text = (useWatch({ control, name }) as string | undefined) ?? "";

  const errorMessage = errors[name]?.message as string | undefined;
  const invalid = Boolean(errorMessage);
  const counted = maxLength !== undefined;
  const hasFooter = invalid || counted;
  const ariaInvalid = invalid || undefined;
  // The error first, then the count.
  const describedBy =
    [invalid && errorId, counted && countId].filter(Boolean).join(" ") ||
    undefined;
  const countText = `${text.length}/${maxLength}`;
  const { base, footer, count } = formTextArea({ invalid });
  const baseClass = base();
  const footerClass = footer();
  const countClass = count();
  const field = register(name);

  return (
    <div className={baseClass}>
      <TextArea
        label={label}
        placeholder={placeholder}
        rows={rows}
        disabled={disabled}
        aria-invalid={ariaInvalid}
        aria-describedby={describedBy}
        {...field}
      />
      {hasFooter && (
        <div className={footerClass}>
          {errorMessage && <Error id={errorId} message={errorMessage} />}
          {counted && (
            <span id={countId} className={countClass}>
              {countText}
            </span>
          )}
        </div>
      )}
    </div>
  );
};
