import { act, render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import { Modal } from "./modal";

describe("<Modal /> - Default Props", () => {
  it("renders Modal when open", () => {
    render(<Modal open={true} onClose={() => {}} title="Test Modal" />);

    expect(screen.getByRole("dialog")).toBeInTheDocument();
  });

  it("does not render Modal when closed", () => {
    render(<Modal open={false} onClose={() => {}} title="Test Modal" />);

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("renders Modal with title", () => {
    render(<Modal open={true} onClose={() => {}} title="Test Modal" />);

    expect(screen.getByText("Test Modal")).toBeInTheDocument();
  });
});

describe("<Modal /> - Custom Props", () => {
  it("renders Modal with description", () => {
    render(
      <Modal
        open={true}
        onClose={() => {}}
        title="Test Modal"
        description="This is a description"
      />,
    );

    expect(screen.getByText("This is a description")).toBeInTheDocument();
  });

  it("renders Modal with children", () => {
    render(
      <Modal open={true} onClose={() => {}} title="Test Modal">
        <p>Modal content</p>
      </Modal>,
    );

    expect(screen.getByText("Modal content")).toBeInTheDocument();
    // A keyboard user reaches the body to scroll a text with no control in it.
    expect(screen.getByText("Modal content").parentElement).toHaveAttribute(
      "tabindex",
      "0",
    );
  });

  it("calls onClose when escape key is pressed", () => {
    const handleClose = vi.fn();
    render(<Modal open={true} onClose={handleClose} title="Test Modal" />);

    fireEvent.keyDown(document, { key: "Escape" });

    expect(handleClose).toHaveBeenCalledTimes(1);
  });

  it("keeps Modal open when the user presses outside it", async () => {
    const handleClose = vi.fn();
    render(<Modal open onClose={handleClose} title="Title" />);

    // Radix starts listening for a press outside after the modal mounts.
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 0));
    });
    fireEvent.pointerDown(document.body);
    fireEvent.click(document.body);

    expect(handleClose).not.toHaveBeenCalled();
    expect(screen.getByRole("dialog")).toBeInTheDocument();
  });

  it("renders close button", () => {
    render(<Modal open={true} onClose={() => {}} title="Test Modal" />);

    expect(screen.getByRole("button", { name: "Close" })).toBeInTheDocument();
  });

  it("calls onClose when close button is clicked", () => {
    const handleClose = vi.fn();
    render(<Modal open={true} onClose={handleClose} title="Test Modal" />);

    fireEvent.click(screen.getByRole("button", { name: "Close" }));

    expect(handleClose).toHaveBeenCalledTimes(1);
  });
});

describe("<Modal /> - Styles", () => {
  it("renders <Modal /> with size xs", () => {
    render(<Modal open onClose={() => {}} title="Test Modal" size="xs" />);
    const dialog = screen.getByRole("dialog", { name: "Test Modal" });

    expect(dialog).toHaveClass("max-w-xs");
  });

  it("renders <Modal /> with color danger", () => {
    render(<Modal open onClose={() => {}} title="Test Modal" color="danger" />);
    const dialog = screen.getByRole("dialog", { name: "Test Modal" });
    const title = screen.getByRole("heading", { name: "Test Modal" });

    expect(dialog).toHaveClass(
      "bg-[color-mix(in_srgb,var(--color-zl-danger)_15%,var(--color-zl-surface))]",
    );
    expect(dialog).not.toHaveClass("bg-zl-surface");
    expect(title).toHaveClass("text-zl-danger-strong");
  });

  it("renders <Modal /> without a color by default", () => {
    render(<Modal open onClose={() => {}} title="Test Modal" />);
    const dialog = screen.getByRole("dialog", { name: "Test Modal" });
    const title = screen.getByRole("heading", { name: "Test Modal" });

    expect(dialog).toHaveClass("bg-zl-surface");
    expect(title).toHaveClass("text-zl-text");
  });

  it("renders <Modal /> with only its body scrolling, under the title and the close button", () => {
    render(
      <Modal open onClose={() => {}} title="Test Modal">
        <p>Modal content</p>
      </Modal>,
    );
    const dialog = screen.getByRole("dialog", { name: "Test Modal" });
    const body = screen.getByText("Modal content").parentElement;

    expect(dialog).toHaveClass("flex", "flex-col", "overflow-hidden");
    expect(body).toHaveClass(
      "min-h-0",
      "overflow-y-auto",
      "focus-visible:outline-2",
    );
    expect(dialog).not.toHaveClass("overflow-y-auto");
    expect(body).not.toHaveClass("focus:outline-none");
  });
});
