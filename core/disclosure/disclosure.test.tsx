import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { Disclosure } from "@zljs/core";

const SUMMARY = "Monday, 23/11";
const CONTENT = "Three orders";

describe("<Disclosure /> - Default Props", () => {
  it("renders <Disclosure /> correctly", () => {
    render(<Disclosure summary={SUMMARY}>{CONTENT}</Disclosure>);
    const disclosure = screen.getByRole("group");
    const summary = screen.getByTestId("disclosure-summary");
    const content = screen.getByTestId("disclosure-content");

    expect(disclosure).toBeInTheDocument();
    expect(content).toHaveTextContent(CONTENT);
    expect(summary).toHaveTextContent(SUMMARY);
    expect(disclosure).not.toHaveAttribute("open");
  });
});

describe("<Disclosure /> - Custom Props", () => {
  it("renders <Disclosure /> with all its props", () => {
    render(
      <Disclosure summary={SUMMARY} defaultOpen variant="outlined">
        {CONTENT}
      </Disclosure>,
    );
    const disclosure = screen.getByRole("group");

    expect(disclosure).toHaveAttribute("open");
  });

  it("opens and closes <Disclosure /> when its summary is clicked", () => {
    render(<Disclosure summary={SUMMARY}>{CONTENT}</Disclosure>);
    const disclosure = screen.getByRole("group");
    const summary = screen.getByTestId("disclosure-summary");

    fireEvent.click(summary);

    expect(disclosure).toHaveAttribute("open");

    fireEvent.click(summary);

    expect(disclosure).not.toHaveAttribute("open");
  });
});

describe("<Disclosure /> - Styles", () => {
  it("renders <Disclosure /> with variant plain by default", () => {
    render(<Disclosure summary={SUMMARY}>{CONTENT}</Disclosure>);
    const disclosure = screen.getByRole("group");
    const summary = screen.getByTestId("disclosure-summary");

    expect(summary).toHaveClass("focus-visible:outline-2");
    expect(disclosure).not.toHaveClass("border");
    expect(summary).not.toHaveClass("focus:outline-none");
  });

  // The native marker swaps a narrow glyph for a wider one when it opens,
  // and the summary jumped sideways on every click.
  it("renders <Disclosure /> with a chevron Icon instead of the native marker", () => {
    render(<Disclosure summary={SUMMARY}>{CONTENT}</Disclosure>);
    const summary = screen.getByTestId("disclosure-summary");
    const chevron = screen.getByTestId("ChevronRight");

    expect(summary).toHaveClass(
      "list-none",
      "[&::-webkit-details-marker]:hidden",
    );
    expect(summary).toContainElement(chevron);
    expect(chevron.querySelector("svg")).toHaveAttribute("aria-hidden", "true");
    expect(chevron).not.toHaveClass("rotate-90");
  });

  it("turns the chevron of <Disclosure /> when it opens and back when it closes", async () => {
    render(<Disclosure summary={SUMMARY}>{CONTENT}</Disclosure>);
    const summary = screen.getByTestId("disclosure-summary");
    const chevron = screen.getByTestId("ChevronRight");

    fireEvent.click(summary);

    await waitFor(() => expect(chevron).toHaveClass("rotate-90"));

    fireEvent.click(summary);

    await waitFor(() => expect(chevron).not.toHaveClass("rotate-90"));
  });

  it("renders <Disclosure /> with the chevron turned when it starts open", () => {
    render(
      <Disclosure summary={SUMMARY} defaultOpen>
        {CONTENT}
      </Disclosure>,
    );

    expect(screen.getByTestId("ChevronRight")).toHaveClass("rotate-90");
  });

  it("renders <Disclosure /> with variant outlined", () => {
    render(
      <Disclosure summary={SUMMARY} variant="outlined">
        {CONTENT}
      </Disclosure>,
    );
    const disclosure = screen.getByRole("group");

    expect(disclosure).toHaveClass("border");
  });
});
