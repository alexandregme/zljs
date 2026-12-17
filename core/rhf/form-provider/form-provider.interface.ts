import type { ReactNode } from "react";
import type {
  FieldValues,
  DefaultValues,
  Mode,
  Resolver,
} from "react-hook-form";

export interface FormProviderProps<T extends FieldValues> {
  children: ReactNode;
  onSubmit: (data: T) => void | Promise<void>;
  defaultValues?: DefaultValues<T>;
  resolver?: Resolver<T>;
  /**
   * When the fields are checked, as `useForm` of react-hook-form takes it:
   * `"onSubmit"` by default, `"onChange"` on each key, `"onBlur"` when a
   * field loses focus, `"onTouched"` from the first blur and then on each
   * key, or `"all"`. After a submit with errors, they are checked on each key
   * whatever the mode.
   */
  mode?: Mode;
}
