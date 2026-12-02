import type { SuggestFeatureButtonProps } from "../../suggest-feature-button.interface";

/** The texts and `onNext` of `SuggestFeatureButton`, with its defaults applied. */
export type SuggestFeatureStepsProps = Required<
  Omit<SuggestFeatureButtonProps, "label" | "iconOnly" | "size" | "title">
>;
