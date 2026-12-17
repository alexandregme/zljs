export interface FormTextAreaProps {
  /** The field in the form's values. */
  name: string;
  label: string;
  placeholder?: string;
  /** The starting height, in lines. */
  rows?: number;
  /**
   * Shows a count such as `12/200` under the field, read with it by a screen
   * reader and red with its error. The user can still type
   * past it: put the same limit in the form's schema, such as
   * `z.string().max(200, "...")`: its message shows, with the count and the
   * border in red, when the form checks the field, on each key with
   * `mode="onChange"` on `FormProvider`.
   */
  maxLength?: number;
  disabled?: boolean;
}
