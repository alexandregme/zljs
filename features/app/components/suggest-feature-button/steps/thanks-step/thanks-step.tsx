"use client";
import { Button } from "../../../../../../core/button";
import { Text } from "../../../../../../core/text";
import type { ThanksStepProps } from "./thanks-step.interface";
import { thanksStep } from "./thanks-step.styles";

/** The last step: the thanks and the button that closes the modal. */
export const ThanksStep = ({
  thanks,
  closeLabel,
  onClose,
}: ThanksStepProps) => {
  const { base, actions } = thanksStep();

  return (
    <div className={base()}>
      <Text>{thanks}</Text>
      <div className={actions()}>
        <Button onClick={onClose}>{closeLabel}</Button>
      </div>
    </div>
  );
};
