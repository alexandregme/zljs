"use client";
import { Button } from "../../../../core/button";
import { useAppStore } from "../../state";
import { ConnectedModal } from "../connected-modal";
import {
  SUGGEST_FEATURE_MODAL_ID,
  suggestFeatureNoQuestions,
} from "./suggest-feature-button.const";
import type { SuggestFeatureButtonProps } from "./suggest-feature-button.interface";
import { SuggestFeatureSteps } from "./steps/suggest-feature-steps";

export const SuggestFeatureButton = ({
  label = "Suggest a feature",
  iconOnly = false,
  size = "md",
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
}: SuggestFeatureButtonProps) => {
  const openModal = useAppStore((s) => s.openModal);

  const suggest = (): void => {
    openModal(SUGGEST_FEATURE_MODAL_ID);
  };

  return (
    <>
      <Button
        color="ghost"
        size={size}
        icon="Lightbulb"
        aria-label={iconOnly ? label : undefined}
        onClick={suggest}
      >
        {!iconOnly && label}
      </Button>
      <ConnectedModal modalId={SUGGEST_FEATURE_MODAL_ID} title={title ?? label}>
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
    </>
  );
};
