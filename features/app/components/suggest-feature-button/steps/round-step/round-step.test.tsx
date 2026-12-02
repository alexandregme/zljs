import { fireEvent, render, screen, within } from "@testing-library/react";
import type { FeatureQuestion } from "@zljs/core";
import { RoundStep } from "./round-step";

const QUESTIONS: FeatureQuestion[] = [
  {
    id: "who",
    question: "Who gets the message?",
    options: ["Customer", "Driver"],
  },
  {
    id: "when",
    question: "When is it sent?",
    options: ["On leaving", "On arriving"],
  },
];

const REQUIRED_PROPS = {
  questions: QUESTIONS,
  picked: {},
  continueLabel: "Continue",
  loadingLabel: "Loading",
  loading: false,
  onPick: () => {},
  onContinue: () => {},
};

describe("<RoundStep /> - Default Props", () => {
  it("renders <RoundStep /> correctly", () => {
    render(<RoundStep {...REQUIRED_PROPS} />);
    const who = screen.getByRole("group", { name: "Who gets the message?" });
    const when = screen.getByRole("group", { name: "When is it sent?" });

    expect(within(who).getAllByRole("radio")).toHaveLength(2);
    expect(within(when).getAllByRole("radio")).toHaveLength(2);
    screen.getAllByRole("radio").forEach((radio) => {
      expect(radio).not.toBeChecked();
      expect(radio).toBeEnabled();
    });
    expect(screen.getByRole("button", { name: "Continue" })).toBeDisabled();
    expect(screen.queryByRole("status")).not.toBeInTheDocument();
  });

  it("calls onPick with the question and the option when an option of <RoundStep /> is picked", () => {
    const handlePick = vi.fn();
    render(<RoundStep {...REQUIRED_PROPS} onPick={handlePick} />);

    fireEvent.click(screen.getByRole("radio", { name: "Driver" }));

    expect(handlePick).toHaveBeenCalledTimes(1);
    expect(handlePick).toHaveBeenCalledWith("who", "Driver");
  });
});

describe("<RoundStep /> - Custom Props", () => {
  it("renders <RoundStep /> with every question picked", () => {
    const handleContinue = vi.fn();
    render(
      <RoundStep
        {...REQUIRED_PROPS}
        picked={{ who: "Customer", when: "On arriving" }}
        onContinue={handleContinue}
      />,
    );
    const next = screen.getByRole("button", { name: "Continue" });

    expect(screen.getByRole("radio", { name: "Customer" })).toBeChecked();
    expect(screen.getByRole("radio", { name: "On arriving" })).toBeChecked();
    expect(next).toBeEnabled();

    fireEvent.click(next);

    expect(handleContinue).toHaveBeenCalledTimes(1);
  });

  it("renders <RoundStep /> with some questions picked", () => {
    render(<RoundStep {...REQUIRED_PROPS} picked={{ who: "Customer" }} />);

    expect(screen.getByRole("button", { name: "Continue" })).toBeDisabled();
  });

  it("renders <RoundStep /> with loading", () => {
    render(
      <RoundStep
        {...REQUIRED_PROPS}
        picked={{ who: "Customer", when: "On arriving" }}
        loading
      />,
    );

    expect(screen.getByRole("status", { name: "Loading" })).toBeInTheDocument();
    screen.getAllByRole("radio").forEach((radio) => {
      expect(radio).toBeDisabled();
    });
    expect(screen.getByRole("button", { name: "Continue" })).toBeDisabled();
  });
});
