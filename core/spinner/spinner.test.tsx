import { render, screen } from "@testing-library/react";
import { Spinner } from "@zljs/core";

const LABEL = "Carregando produtos";

describe("<Spinner /> - Default Props", () => {
  it("renders <Spinner /> correctly", () => {
    render(<Spinner />);
    const spinner = screen.getByRole("status", { name: "Loading" });

    expect(spinner).toBeInTheDocument();
    expect(spinner).toContainElement(screen.getByTestId("LoaderCircle"));
    expect(spinner.querySelector("svg")).toHaveAttribute("width", "16");
  });
});

describe("<Spinner /> - Custom Props", () => {
  it("renders <Spinner /> with all its props", () => {
    render(<Spinner variant="dots" size="lg" label={LABEL} />);
    const spinner = screen.getByRole("status", { name: LABEL });

    expect(spinner).toContainElement(screen.getByTestId("Loader"));
    expect(spinner.querySelector("svg")).toHaveAttribute("width", "24");
    expect(spinner).not.toHaveTextContent(LABEL);
  });

  it("renders <Spinner /> with an empty label", () => {
    render(<Spinner label="  " />);
    const spinner = screen.getByRole("status", { name: "Loading" });

    expect(spinner).toBeInTheDocument();
  });

  it("renders <Spinner /> with variant refresh", () => {
    render(<Spinner variant="refresh" />);
    const spinner = screen.getByRole("status", { name: "Loading" });

    expect(spinner).toContainElement(screen.getByTestId("RefreshCw"));
  });
});

describe("<Spinner /> - Styles", () => {
  it("renders <Spinner /> spinning", () => {
    render(<Spinner />);
    const spinner = screen.getByRole("status", { name: "Loading" });

    expect(spinner).toHaveClass("animate-spin");
  });
});
