import type { FeatureQuestion } from "./suggest-feature-button.interface";

/** The id of the suggest feature modal in `useAppStore`. */
export const SUGGEST_FEATURE_MODAL_ID = "zljs-suggest-feature";

/** The `onNext` of an app that passes none: there is nothing to ask. */
export const suggestFeatureNoQuestions = (): Promise<FeatureQuestion[]> =>
  Promise.resolve([]);
