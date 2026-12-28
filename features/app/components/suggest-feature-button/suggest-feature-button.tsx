"use client";
import { Button } from "../../../../core/button";
import { useAppStore } from "../../state";
import { SuggestFeatureModal } from "../suggest-feature-modal";
import { SUGGEST_FEATURE_MODAL_ID } from "./suggest-feature-button.const";
import type { SuggestFeatureButtonProps } from "./suggest-feature-button.interface";

export const SuggestFeatureButton = ({
  label = "Suggest a feature",
  iconOnly = false,
  size = "md",
  modal = true,
  title,
  intro,
  descriptionLabel,
  startLabel,
  continueLabel,
  loadingLabel,
  thanks,
  closeLabel,
  errorMessage,
  onNext,
}: SuggestFeatureButtonProps) => {
  const openModal = useAppStore((s) => s.openModal);
  const buttonLabel = iconOnly ? label : undefined;

  const suggest = (): void => {
    openModal(SUGGEST_FEATURE_MODAL_ID);
  };

  return (
    <>
      <Button
        color="ghost"
        size={size}
        icon="Lightbulb"
        aria-label={buttonLabel}
        onClick={suggest}
      >
        {!iconOnly && label}
      </Button>
      {modal && (
        <SuggestFeatureModal
          label={label}
          title={title}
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
      )}
    </>
  );
};
