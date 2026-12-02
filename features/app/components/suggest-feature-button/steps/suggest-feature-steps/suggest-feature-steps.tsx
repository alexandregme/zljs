"use client";
import { useState } from "react";
import { useToastStore } from "../../../../../toaster/state";
import { useAppStore } from "../../../../state";
import { SUGGEST_FEATURE_MODAL_ID } from "../../suggest-feature-button.const";
import type {
  FeatureAnswer,
  FeatureQuestion,
} from "../../suggest-feature-button.interface";
import { IdeaStep } from "../idea-step";
import { RoundStep } from "../round-step";
import { ThanksStep } from "../thanks-step";
import type { SuggestFeatureStepsProps } from "./suggest-feature-steps.interface";

/**
 * Holds the suggestion and decides which step shows: the idea, each round,
 * then the thanks. It lives inside the modal, which unmounts it on close, so a
 * new opening starts over.
 */
export const SuggestFeatureSteps = ({
  intro,
  descriptionLabel,
  startLabel,
  continueLabel,
  loadingLabel,
  thanks,
  closeLabel,
  errorMessage,
  onNext,
}: SuggestFeatureStepsProps) => {
  const closeModal = useAppStore((s) => s.closeModal);
  const [description, setDescription] = useState("");
  const [answers, setAnswers] = useState<FeatureAnswer[]>([]);
  const [questions, setQuestions] = useState<FeatureQuestion[]>([]);
  // The option picked for each question of the current round, by its id.
  const [picked, setPicked] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const askNext = async (answered: FeatureAnswer[]): Promise<void> => {
    setLoading(true);
    try {
      const next = await onNext({ description, answers: answered });
      setAnswers(answered);
      setQuestions(next);
      setPicked({});
      setDone(next.length === 0);
    } catch {
      // The user keeps what they wrote or picked, and can send it again.
      useToastStore.getState().error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const pick = (id: string, option: string): void => {
    setPicked((current) => ({ ...current, [id]: option }));
  };

  const start = (): void => {
    void askNext([]);
  };

  const answerRound = (): void => {
    const round = questions.map(({ id, question }) => ({
      id,
      question,
      answer: picked[id]!,
    }));
    void askNext([...answers, ...round]);
  };

  const close = (): void => {
    closeModal(SUGGEST_FEATURE_MODAL_ID);
  };

  if (done) {
    return (
      <ThanksStep thanks={thanks} closeLabel={closeLabel} onClose={close} />
    );
  }

  if (questions.length > 0) {
    return (
      <RoundStep
        questions={questions}
        picked={picked}
        continueLabel={continueLabel}
        loadingLabel={loadingLabel}
        loading={loading}
        onPick={pick}
        onContinue={answerRound}
      />
    );
  }

  return (
    <IdeaStep
      intro={intro}
      descriptionLabel={descriptionLabel}
      startLabel={startLabel}
      loadingLabel={loadingLabel}
      description={description}
      loading={loading}
      onDescribe={setDescription}
      onStart={start}
    />
  );
};
