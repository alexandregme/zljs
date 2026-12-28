import type { Size } from "../../../../core/types";

/** A question of a round, answered by picking one of its options. */
export interface FeatureQuestion {
  /** Unique among the questions of the whole suggestion. */
  id: string;
  question: string;
  /** The answers to pick from, 2 to 4, each one clear on its own. */
  options: string[];
}

/** A question the user answered, with the option they picked. */
export interface FeatureAnswer {
  id: string;
  question: string;
  answer: string;
}

/** Everything the user told so far: their idea and every answer, in order. */
export interface FeatureSuggestion {
  description: string;
  answers: FeatureAnswer[];
}

export interface SuggestFeatureButtonProps {
  /** The text of the button. With `iconOnly`, its accessible name. */
  label?: string;
  /**
   * Shows the icon alone, for a place with no room for the text, such as a
   * collapsed sidebar.
   */
  iconOnly?: boolean;
  /** The size of the button. `lg` is for a touch screen. */
  size?: Size;
  /**
   * Whether the button renders the modal it opens, `true` by default. With
   * `false` it only opens it, and a `SuggestFeatureModal` somewhere else on
   * the page shows it and takes the texts and `onNext`: the modal then stays
   * open, with what the user wrote, when the button leaves the page.
   */
  modal?: boolean;
  /** The title of the modal. By default, the `label`. */
  title?: string;
  /** The text the modal opens with, over the field for the idea. */
  intro?: string;
  /** The label of the field where the user describes the idea. */
  descriptionLabel?: string;
  /** The button that sends the idea and asks the first round. */
  startLabel?: string;
  /** The button that sends the answers of a round. */
  continueLabel?: string;
  /** The name of the spinner while `onNext` runs. */
  loadingLabel?: string;
  /** The text shown when there is nothing left to ask. */
  thanks?: string;
  /** The button that closes the modal under `thanks`. */
  closeLabel?: string;
  /** The toast when `onNext` fails. The user stays where they were and can try again. */
  errorMessage?: string;
  /**
   * Gets the next round from the idea and every answer so far: the app's list
   * today, an API that interviews the user tomorrow. No question means the
   * suggestion is complete, and the modal shows `thanks`. A rejected promise
   * shows the `errorMessage` toast. Without it, the modal goes from the idea
   * straight to `thanks`, and the idea is sent nowhere.
   */
  onNext?: (suggestion: FeatureSuggestion) => Promise<FeatureQuestion[]>;
}
