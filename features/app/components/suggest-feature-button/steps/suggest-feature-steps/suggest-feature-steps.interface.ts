import type { SuggestFeatureButtonProps } from "../../suggest-feature-button.interface";

/** The texts and `onNext` of `SuggestFeatureModal`, with its defaults applied. */
export type SuggestFeatureStepsProps = Required<
  Omit<
    SuggestFeatureButtonProps,
    "label" | "iconOnly" | "size" | "modal" | "title"
  >
>;
