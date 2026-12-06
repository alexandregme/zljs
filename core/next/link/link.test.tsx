import { fireEvent, render, screen } from "@testing-library/react";
import { MockRouteProvider } from "@test-utils";
import { Icon } from "@zljs/core";
import { Link } from "./link";

const HREF = "/orders";
const EXTERNAL_HREF = "https://github.com/alexandregme/zljs";

describe("<Link /> - Default Props", () => {
  it("renders <Link /> correctly", () => {
    render(<Link href={HREF}>Orders</Link>);
    const link = screen.getByRole("link", { name: "Orders" });

    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute("href", HREF);
  });

  it("renders <Link /> without its optional props by default", () => {
    render(
      <MockRouteProvider>
        <Link href={HREF}>Orders</Link>
      </MockRouteProvider>,
    );
    const link = screen.getByRole("link", { name: "Orders" });

    expect(link).not.toHaveAttribute("target");
    expect(link).not.toHaveAttribute("aria-current");
    expect(link).not.toHaveAttribute("aria-label");
    expect(() => fireEvent.click(link)).not.toThrow();
  });
});

describe("<Link /> - Custom Props", () => {
  it("renders <Link /> with all its props", () => {
    render(
      <Link
        href={EXTERNAL_HREF}
        target="_blank"
        variant="nav"
        color="none"
        active
        aria-label="Orders"
      >
        <Icon name="Package" />
      </Link>,
    );
    const link = screen.getByRole("link", { name: "Orders" });

    expect(link).toHaveAttribute("href", EXTERNAL_HREF);
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("aria-current", "page");
  });

  it("renders <Link /> with children as an element", () => {
    render(
      <Link href={HREF}>
        <Icon name="Package" aria-label="Orders" />
      </Link>,
    );
    const link = screen.getByRole("link", { name: "Orders" });

    expect(link.querySelector("svg")).toBeInTheDocument();
  });
  it("calls onClick when <Link /> is clicked", () => {
    const handleClick = vi.fn();
    render(
      <MockRouteProvider>
        <Link href={HREF} onClick={handleClick}>
          Orders
        </Link>
      </MockRouteProvider>,
    );

    fireEvent.click(screen.getByRole("link", { name: "Orders" }));

    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});

describe("<Link /> - Styles", () => {
  it("renders <Link /> with color primary by default", () => {
    render(<Link href={HREF}>Orders</Link>);
    const link = screen.getByRole("link", { name: "Orders" });

    expect(link).toHaveClass("text-zl-primary");
  });

  it("renders <Link /> with color warning", () => {
    render(
      <Link href={HREF} color="warning">
        Orders
      </Link>,
    );
    const link = screen.getByRole("link", { name: "Orders" });

    expect(link).toHaveClass("text-zl-warning");
    expect(link).not.toHaveClass("text-zl-primary");
  });

  it("renders <Link /> with no text color on color none, so it inherits", () => {
    render(
      <Link href={HREF} color="none">
        Orders
      </Link>,
    );
    const link = screen.getByRole("link", { name: "Orders" });

    expect(link.className).not.toContain("text-zl-");
  });

  it("renders <Link /> underlined, so it doesn't rely on color alone", () => {
    render(<Link href={HREF}>Orders</Link>);
    const link = screen.getByRole("link", { name: "Orders" });

    expect(link).toHaveClass("underline");
  });

  it("renders <Link /> with a 44px touch target", () => {
    render(<Link href={HREF}>Orders</Link>);
    const link = screen.getByRole("link", { name: "Orders" });

    expect(link).toHaveClass("relative", "after:h-11", "after:min-w-11");
  });

  it("renders <Link /> with a real focus outline", () => {
    render(<Link href={HREF}>Orders</Link>);
    const link = screen.getByRole("link", { name: "Orders" });

    expect(link).toHaveClass("focus-visible:outline-2");
    expect(link).not.toHaveClass("focus:outline-none");
  });

  it("renders <Link /> with variant nav as a block with no underline", () => {
    render(
      <Link href={HREF} variant="nav">
        Orders
      </Link>,
    );
    const link = screen.getByRole("link", { name: "Orders" });

    expect(link).toHaveClass("flex", "focus-visible:outline-2");
    expect(link).not.toHaveClass("underline");
    expect(link).not.toHaveClass("after:h-11");
    expect(link).not.toHaveClass("bg-neutral-500/30");
  });

  it("renders <Link /> with variant nav and active with the active background", () => {
    render(
      <Link href={HREF} variant="nav" active>
        Orders
      </Link>,
    );
    const link = screen.getByRole("link", { name: "Orders" });

    expect(link).toHaveClass("bg-neutral-500/30");
  });

  it("renders <Link /> with variant tab as a column with the safe area inside", () => {
    render(
      <Link href={HREF} variant="tab" color="none" active>
        Orders
      </Link>,
    );
    const link = screen.getByRole("link", { name: "Orders" });

    expect(link).toHaveClass(
      "flex-col",
      "min-h-14",
      "pb-[calc(0.25rem+env(safe-area-inset-bottom))]",
      "focus-visible:outline-2",
      "focus-visible:-outline-offset-2",
      "hover:text-zl-text",
    );
    expect(link).not.toHaveClass("underline");
    expect(link).not.toHaveClass("bg-neutral-500/30");
  });

  it("renders <Link /> with variant tab and a color without the hover of none", () => {
    render(
      <Link href={HREF} variant="tab">
        Orders
      </Link>,
    );
    const link = screen.getByRole("link", { name: "Orders" });

    expect(link).toHaveClass("text-zl-primary");
    expect(link).not.toHaveClass("hover:text-zl-text");
  });

  it("renders an inline <Link /> with active without the active background", () => {
    render(
      <Link href={HREF} active>
        Orders
      </Link>,
    );
    const link = screen.getByRole("link", { name: "Orders" });

    expect(link).not.toHaveClass("bg-neutral-500/30");
  });
});
