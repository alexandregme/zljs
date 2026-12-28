import type { SuggestFeatureButtonProps } from "../suggest-feature-button/suggest-feature-button.interface";

/**
 * The texts and `onNext` of `SuggestFeatureButton`. `label` is the title of
 * the modal when there is no `title`.
 */
export type SuggestFeatureModalProps = Omit<
  SuggestFeatureButtonProps,
  "iconOnly" | "size" | "modal"
>;
