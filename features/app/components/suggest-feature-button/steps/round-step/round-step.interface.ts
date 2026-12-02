import type { FeatureQuestion } from "../../suggest-feature-button.interface";

export interface RoundStepProps {
  /** The questions of the round, each a group of options. */
  questions: FeatureQuestion[];
  /** The option picked for each question so far, by the id of the question. */
  picked: Record<string, string>;
  /** The button that sends the answers of the round. */
  continueLabel: string;
  /** The name of the spinner while the answers are sent. */
  loadingLabel: string;
  /** The answers are being sent: the options and the button wait. */
  loading: boolean;
  /** Called with the id of the question and the option the user picked. */
  onPick: (id: string, option: string) => void;
  /** Sends the answers. The button calls it only when every question has one. */
  onContinue: () => void;
}
