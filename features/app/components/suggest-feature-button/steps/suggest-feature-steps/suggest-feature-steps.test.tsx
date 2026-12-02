import {
  act,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import type { FeatureQuestion } from "@zljs/core";
import { appInitialState, useAppStore, useToastStore } from "@zljs/core";
import { SuggestFeatureSteps } from "./suggest-feature-steps";

const IDEA = "Tell the customer when the delivery leaves";

const ROUND: FeatureQuestion[] = [
  {
    id: "who",
    question: "Who gets the message?",
    options: ["Customer", "Driver"],
  },
];

const REQUIRED_PROPS = {
  intro: "Tell us what you want the app to do.",
  descriptionLabel: "Your idea",
  startLabel: "Start",
  continueLabel: "Continue",
  loadingLabel: "Loading",
  thanks: "Thanks!",
  closeLabel: "Done",
  errorMessage: "Could not send.",
  onNext: () => Promise.resolve([]),
};

const start = () => {
  fireEvent.change(screen.getByRole("textbox", { name: "Your idea" }), {
    target: { value: IDEA },
  });
  fireEvent.click(screen.getByRole("button", { name: "Start" }));
};

// Closing goes through `useAppStore` and the error to `useToastStore`, which
// every test shares.
afterEach(() => {
  act(() => {
    useAppStore.setState(appInitialState);
    useToastStore.setState({ toasts: [] });
  });
});

describe("<SuggestFeatureSteps /> - Default Props", () => {
  it("renders <SuggestFeatureSteps /> correctly", () => {
    render(<SuggestFeatureSteps {...REQUIRED_PROPS} />);

    expect(screen.getByRole("textbox", { name: "Your idea" })).toHaveValue("");
    expect(screen.queryByRole("radio")).not.toBeInTheDocument();
    expect(screen.queryByText("Thanks!")).not.toBeInTheDocument();
  });

  it("shows the round onNext returns, then the thanks, when <SuggestFeatureSteps /> is answered", async () => {
    const handleNext = vi
      .fn()
      .mockResolvedValueOnce(ROUND)
      .mockResolvedValueOnce([]);
    render(<SuggestFeatureSteps {...REQUIRED_PROPS} onNext={handleNext} />);

    start();
    fireEvent.click(await screen.findByRole("radio", { name: "Driver" }));

    expect(screen.queryByRole("textbox")).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Continue" }));

    expect(await screen.findByText("Thanks!")).toBeInTheDocument();
    expect(handleNext).toHaveBeenNthCalledWith(1, {
      description: IDEA,
      answers: [],
    });
    expect(handleNext).toHaveBeenNthCalledWith(2, {
      description: IDEA,
      answers: [
        { id: "who", question: "Who gets the message?", answer: "Driver" },
      ],
    });
  });

  it("closes the modal when the thanks of <SuggestFeatureSteps /> is done", async () => {
    act(() => {
      useAppStore.getState().openModal("zljs-suggest-feature");
    });
    render(<SuggestFeatureSteps {...REQUIRED_PROPS} />);

    start();
    fireEvent.click(await screen.findByRole("button", { name: "Done" }));

    expect(useAppStore.getState().isModalOpen("zljs-suggest-feature")).toBe(
      false,
    );
  });

  it("stays on the step and sends the error toast when onNext of <SuggestFeatureSteps /> fails", async () => {
    render(
      <SuggestFeatureSteps
        {...REQUIRED_PROPS}
        onNext={() => Promise.reject(new Error("offline"))}
      />,
    );

    start();

    await waitFor(() => {
      expect(useToastStore.getState().toasts).toHaveLength(1);
    });

    expect(useToastStore.getState().toasts[0]?.message).toBe("Could not send.");
    expect(screen.getByRole("textbox", { name: "Your idea" })).toHaveValue(
      IDEA,
    );
  });
});
