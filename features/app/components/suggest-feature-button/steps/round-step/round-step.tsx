"use client";
import type { ChangeEvent } from "react";
import { Button } from "../../../../../../core/button";
import { Radio } from "../../../../../../core/forms/radio";
import { Spinner } from "../../../../../../core/spinner";
import { Text } from "../../../../../../core/text";
import type { RoundStepProps } from "./round-step.interface";
import { roundStep } from "./round-step.styles";

/** A round of questions, each answered by picking one of its options. */
export const RoundStep = ({
  questions,
  picked,
  continueLabel,
  loadingLabel,
  loading,
  onPick,
  onContinue,
}: RoundStepProps) => {
  const { base, question, actions } = roundStep();
  const answered = questions.every(({ id }) => picked[id]);

  // The name of each radio is the id of its question.
  const pick = (event: ChangeEvent<HTMLInputElement>): void => {
    onPick(event.target.name, event.target.value);
  };

  return (
    <div className={base()}>
      {questions.map(({ id, question: text, options }) => (
        <fieldset key={id} className={question()}>
          <legend>
            <Text as="span">{text}</Text>
          </legend>
          {options.map((option) => (
            <Radio
              key={option}
              name={id}
              value={option}
              label={option}
              checked={picked[id] === option}
              disabled={loading}
              onChange={pick}
            />
          ))}
        </fieldset>
      ))}
      <div className={actions()}>
        {loading && <Spinner size="sm" label={loadingLabel} />}
        <Button disabled={!answered || loading} onClick={onContinue}>
          {continueLabel}
        </Button>
      </div>
    </div>
  );
};
