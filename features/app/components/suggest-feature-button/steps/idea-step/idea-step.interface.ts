export interface IdeaStepProps {
  /** The text over the field. */
  intro: string;
  /** The label of the field for the idea. */
  descriptionLabel: string;
  /** The button that sends the idea. */
  startLabel: string;
  /** The name of the spinner while the idea is sent. */
  loadingLabel: string;
  /** The idea the user wrote so far. */
  description: string;
  /** The idea is being sent: the field and the button wait. */
  loading: boolean;
  /** Called with the new text on each change of the field. */
  onDescribe: (description: string) => void;
  /** Sends the idea. The button calls it only when the idea has text. */
  onStart: () => void;
}
