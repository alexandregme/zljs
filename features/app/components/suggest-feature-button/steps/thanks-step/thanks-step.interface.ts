export interface ThanksStepProps {
  /** The text shown when there is nothing left to ask. */
  thanks: string;
  /** The button that closes the modal. */
  closeLabel: string;
  /** Closes the modal. */
  onClose: () => void;
}
