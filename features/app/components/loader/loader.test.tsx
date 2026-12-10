import { render, screen } from "@testing-library/react";
import { Loader } from "./loader";
import { appInitialState, useAppStore } from "@zljs/core";

const reset = () => useAppStore.setState(appInitialState);

describe("<Loader />", () => {
  beforeEach(() => reset());

  it("does not render when not fetching", () => {
    render(<Loader />);

    expect(screen.queryByRole("status")).not.toBeInTheDocument();
  });

  it("renders overlay when fetching", () => {
    useAppStore.getState().startFetching();

    render(<Loader />);

    expect(screen.getByRole("status")).toBeInTheDocument();
  });

  it("renders Spinner", () => {
    useAppStore.getState().startFetching();

    render(<Loader />);

    expect(screen.getByTestId("spinner")).toBeInTheDocument();
  });

  it("has default aria-label Loading", () => {
    useAppStore.getState().startFetching();

    render(<Loader />);

    expect(screen.getByLabelText("Loading")).toBeInTheDocument();
  });

  it("shows no text without a label", () => {
    useAppStore.getState().startFetching();

    render(<Loader />);

    expect(screen.queryByText("Loading")).not.toBeInTheDocument();
  });

  it("accepts custom label", () => {
    useAppStore.getState().startFetching();

    render(<Loader label="Carregando" />);

    expect(screen.getByLabelText("Carregando")).toBeInTheDocument();
  });

  it("shows no text with an empty label", () => {
    useAppStore.getState().startFetching();

    render(<Loader label="  " />);

    expect(screen.getByRole("status", { name: "Loading" })).toBeInTheDocument();
    expect(screen.queryByTestId("text")).not.toBeInTheDocument();
  });

  it("shows the label under the spinner", () => {
    useAppStore.getState().startFetching();

    render(<Loader label="Carregando" />);

    expect(screen.getByText("Carregando")).toBeInTheDocument();
  });
});
