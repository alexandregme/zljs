import { fireEvent, render, screen } from "@testing-library/react";
import { ThanksStep } from "./thanks-step";

describe("<ThanksStep /> - Default Props", () => {
  it("renders <ThanksStep /> correctly", () => {
    render(
      <ThanksStep thanks="Thanks!" closeLabel="Done" onClose={() => {}} />,
    );

    expect(screen.getByText("Thanks!")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Done" })).toBeEnabled();
  });

  it("calls onClose when the button of <ThanksStep /> is clicked", () => {
    const handleClose = vi.fn();
    render(
      <ThanksStep thanks="Thanks!" closeLabel="Done" onClose={handleClose} />,
    );

    fireEvent.click(screen.getByRole("button", { name: "Done" }));

    expect(handleClose).toHaveBeenCalledTimes(1);
  });
});
