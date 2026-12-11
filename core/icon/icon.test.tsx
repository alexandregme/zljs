import { render, screen } from "@testing-library/react";
import { Icon } from "@zljs/core";
import { iconNames } from "./icon.const";

describe("<Icon /> - Default Props", () => {
  it("renders <Icon /> correctly", () => {
    render(<Icon name="X" />);
    const icon = screen.getByTestId("X");

    expect(icon).toBeInTheDocument();
    expect(icon.querySelector("svg")).toBeInTheDocument();
  });

  it("renders <Icon /> with size md by default", () => {
    render(<Icon name="X" />);
    const icon = screen.getByTestId("X");

    expect(icon.querySelector("svg")).toHaveAttribute("width", "16");
  });

  it("renders <Icon /> without aria-label by default", () => {
    render(<Icon name="X" />);
    const icon = screen.getByTestId("X");

    expect(icon).not.toHaveAttribute("aria-label");
    expect(icon).not.toHaveAttribute("role");
  });

  it("renders <Icon /> brand svg hidden from assistive technology by default", () => {
    render(<Icon name="SiWhatsapp" />);
    const icon = screen.getByTestId("SiWhatsapp");

    expect(icon.querySelector("svg")).toHaveAttribute("aria-hidden", "true");
  });
});

describe("<Icon /> - Custom Props", () => {
  it.each(iconNames)("renders <Icon /> with name %s", (name) => {
    render(<Icon name={name} />);
    const icon = screen.getByTestId(name);

    expect(icon.querySelector("svg")).toBeInTheDocument();
  });

  it("renders <Icon /> empty with an unknown name", () => {
    const { container } = render(
      <Icon name={"InvalidIcon" as unknown as "Check"} />,
    );

    expect(container).toBeEmptyDOMElement();
  });

  it("renders <Icon /> with size sm", () => {
    render(<Icon name="X" size="sm" />);
    const icon = screen.getByTestId("X");

    expect(icon.querySelector("svg")).toHaveAttribute("width", "12");
  });

  it("renders <Icon /> with size xl", () => {
    render(<Icon name="X" size="xl" />);
    const icon = screen.getByTestId("X");

    expect(icon.querySelector("svg")).toHaveAttribute("width", "32");
  });

  it("renders <Icon /> turned by rotate", () => {
    render(<Icon name="ChevronRight" rotate={90} />);
    const icon = screen.getByTestId("ChevronRight");

    expect(icon).toHaveClass("rotate-90");
  });

  it("renders <Icon /> turned upside down by rotate 180", () => {
    render(<Icon name="ChevronRight" rotate={180} />);
    const icon = screen.getByTestId("ChevronRight");

    expect(icon).toHaveClass("rotate-180");
  });

  // 270 turns a quarter back, so going between 0 and 270 is a short turn.
  it("renders <Icon /> turned a quarter back by rotate 270", () => {
    render(<Icon name="ChevronRight" rotate={270} />);
    const icon = screen.getByTestId("ChevronRight");

    expect(icon).toHaveClass("-rotate-90");
  });

  it("renders <Icon /> with aria-label", () => {
    render(<Icon name="SiWhatsapp" aria-label="WhatsApp" />);
    const icon = screen.getByRole("img", { name: "WhatsApp" });

    expect(icon).toBeInTheDocument();
  });
});

describe("<Icon /> - Styles", () => {
  it("renders <Icon /> with no color class by default, so it inherits", () => {
    render(<Icon name="X" />);
    const icon = screen.getByTestId("X");

    expect(icon.className).not.toMatch(/text-/);
  });

  // A box of its own: in a flex row the icon never shrinks, and nothing
  // around it moves when it changes.
  it("renders <Icon /> in a box that doesn't shrink", () => {
    render(<Icon name="X" />);
    const icon = screen.getByTestId("X");

    expect(icon).toHaveClass("inline-flex", "shrink-0");
  });

  it("renders <Icon /> unturned by default, ready to turn smoothly", () => {
    render(<Icon name="ChevronRight" />);
    const icon = screen.getByTestId("ChevronRight");

    expect(icon.className).not.toMatch(/rotate-/);
    expect(icon).toHaveClass(
      "transition-transform",
      "motion-reduce:transition-none",
    );
  });

  it("renders <Icon /> with color warning", () => {
    render(<Icon name="X" color="warning" />);
    const icon = screen.getByTestId("X");

    expect(icon).toHaveClass("text-zl-warning");
  });

  it("renders <Icon /> with no color class on color none, so it inherits", () => {
    render(<Icon name="X" color="none" />);
    const icon = screen.getByTestId("X");

    expect(icon.className).not.toMatch(/text-/);
  });
});
