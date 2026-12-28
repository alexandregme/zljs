"use client";
import { ConnectedModal } from "../connected-modal";
import { SuggestFeatureSteps } from "../suggest-feature-button/steps/suggest-feature-steps";
import {
  SUGGEST_FEATURE_MODAL_ID,
  suggestFeatureNoQuestions,
} from "../suggest-feature-button/suggest-feature-button.const";
import type { SuggestFeatureModalProps } from "./suggest-feature-modal.interface";

export const SuggestFeatureModal = ({
  label = "Suggest a feature",
  title,
  intro = "Tell us what you want the app to do. We will ask a few questions to understand it.",
  descriptionLabel = "Your idea",
  startLabel = "Start",
  continueLabel = "Continue",
  loadingLabel = "Loading",
  thanks = "Thanks! We got your suggestion.",
  closeLabel = "Done",
  errorMessage = "Could not send your answers. Try again.",
  onNext = suggestFeatureNoQuestions,
}: SuggestFeatureModalProps) => {
  const modalTitle = title ?? label;

  return (
    <ConnectedModal modalId={SUGGEST_FEATURE_MODAL_ID} title={modalTitle}>
      <SuggestFeatureSteps
        intro={intro}
        descriptionLabel={descriptionLabel}
        startLabel={startLabel}
        continueLabel={continueLabel}
        loadingLabel={loadingLabel}
        thanks={thanks}
        closeLabel={closeLabel}
        errorMessage={errorMessage}
        onNext={onNext}
      />
    </ConnectedModal>
  );
};
