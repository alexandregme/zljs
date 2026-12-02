import { fireEvent, render, screen } from "@testing-library/react";
import { IdeaStep } from "./idea-step";

const IDEA = "Tell the customer when the delivery leaves";

const REQUIRED_PROPS = {
  intro: "Tell us what you want the app to do.",
  descriptionLabel: "Your idea",
  startLabel: "Start",
  loadingLabel: "Loading",
  description: "",
  loading: false,
  onDescribe: () => {},
  onStart: () => {},
};

describe("<IdeaStep /> - Default Props", () => {
  it("renders <IdeaStep /> correctly", () => {
    render(<IdeaStep {...REQUIRED_PROPS} />);
    const field = screen.getByRole("textbox", { name: "Your idea" });

    expect(
      screen.getByText("Tell us what you want the app to do."),
    ).toBeInTheDocument();
    expect(field).toHaveValue("");
    expect(field).toBeEnabled();
    expect(screen.getByRole("button", { name: "Start" })).toBeDisabled();
    expect(screen.queryByRole("status")).not.toBeInTheDocument();
  });

  it("calls onDescribe when the field of <IdeaStep /> is typed in", () => {
    const handleDescribe = vi.fn();
    render(<IdeaStep {...REQUIRED_PROPS} onDescribe={handleDescribe} />);
    const field = screen.getByRole("textbox", { name: "Your idea" });

    fireEvent.change(field, { target: { value: IDEA } });

    expect(handleDescribe).toHaveBeenCalledTimes(1);
  });
});

describe("<IdeaStep /> - Custom Props", () => {
  it("renders <IdeaStep /> with a description", () => {
    const handleStart = vi.fn();
    render(
      <IdeaStep {...REQUIRED_PROPS} description={IDEA} onStart={handleStart} />,
    );
    const start = screen.getByRole("button", { name: "Start" });

    expect(screen.getByRole("textbox", { name: "Your idea" })).toHaveValue(
      IDEA,
    );
    expect(start).toBeEnabled();

    fireEvent.click(start);

    expect(handleStart).toHaveBeenCalledTimes(1);
  });

  it("renders <IdeaStep /> with a description of blank spaces", () => {
    render(<IdeaStep {...REQUIRED_PROPS} description="   " />);

    expect(screen.getByRole("button", { name: "Start" })).toBeDisabled();
  });

  it("renders <IdeaStep /> with loading", () => {
    render(<IdeaStep {...REQUIRED_PROPS} description={IDEA} loading />);

    expect(screen.getByRole("status", { name: "Loading" })).toBeInTheDocument();
    expect(screen.getByRole("textbox", { name: "Your idea" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Start" })).toBeDisabled();
  });
});
