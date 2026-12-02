"use client";
import type { ChangeEvent } from "react";
import { Button } from "../../../../../../core/button";
import { TextArea } from "../../../../../../core/forms/text-area";
import { Spinner } from "../../../../../../core/spinner";
import { Text } from "../../../../../../core/text";
import type { IdeaStepProps } from "./idea-step.interface";
import { ideaStep } from "./idea-step.styles";

/** The first step: the intro and the field where the user describes the idea. */
export const IdeaStep = ({
  intro,
  descriptionLabel,
  startLabel,
  loadingLabel,
  description,
  loading,
  onDescribe,
  onStart,
}: IdeaStepProps) => {
  const { base, actions } = ideaStep();

  const describe = (event: ChangeEvent<HTMLTextAreaElement>): void => {
    onDescribe(event.target.value);
  };

  return (
    <div className={base()}>
      <Text>{intro}</Text>
      <TextArea
        label={descriptionLabel}
        value={description}
        rows={4}
        disabled={loading}
        onChange={describe}
      />
      <div className={actions()}>
        {loading && <Spinner size="sm" label={loadingLabel} />}
        <Button disabled={!description.trim() || loading} onClick={onStart}>
          {startLabel}
        </Button>
      </div>
    </div>
  );
};
