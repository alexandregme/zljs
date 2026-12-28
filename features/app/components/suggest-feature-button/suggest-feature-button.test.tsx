import {
  act,
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import type { FeatureQuestion } from "@zljs/core";
import {
  appInitialState,
  SuggestFeatureButton,
  useAppStore,
  useToastStore,
} from "@zljs/core";

const IDEA = "Tell the customer when the delivery leaves";

const ROUND: FeatureQuestion[] = [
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

// Answers the first call with `ROUND` and the second with no question.
const oneRound = () =>
  vi.fn().mockResolvedValueOnce(ROUND).mockResolvedValueOnce([]);

const open = (name = "Suggest a feature") => {
  fireEvent.click(screen.getByRole("button", { name }));
  return screen.getByRole("dialog");
};

const describeIdea = (dialog: HTMLElement, label = "Your idea") => {
  fireEvent.change(within(dialog).getByRole("textbox", { name: label }), {
    target: { value: IDEA },
  });
};

// The modal opens through `useAppStore` and the error goes to `useToastStore`,
// which every test shares.
afterEach(() => {
  act(() => {
    useAppStore.setState(appInitialState);
    useToastStore.setState({ toasts: [] });
  });
});

describe("<SuggestFeatureButton /> - Default Props", () => {
  it("renders <SuggestFeatureButton /> correctly", () => {
    render(<SuggestFeatureButton />);
    const button = screen.getByRole("button", { name: "Suggest a feature" });

    expect(button).toBeInTheDocument();
    expect(button).toHaveTextContent("Suggest a feature");
    expect(button.querySelector("svg")).toHaveAttribute("aria-hidden", "true");
    expect(button).not.toHaveAttribute("aria-label");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("opens the intro of <SuggestFeatureButton /> when it is clicked", () => {
    render(<SuggestFeatureButton />);

    const dialog = open();

    expect(dialog).toHaveAccessibleName("Suggest a feature");
    expect(
      within(dialog).getByText(
        "Tell us what you want the app to do. We will ask a few questions to understand it.",
      ),
    ).toBeInTheDocument();
    expect(
      within(dialog).getByRole("textbox", { name: "Your idea" }),
    ).toHaveValue("");
    expect(
      within(dialog).getByRole("button", { name: "Start" }),
    ).toBeDisabled();

    describeIdea(dialog);

    expect(within(dialog).getByRole("button", { name: "Start" })).toBeEnabled();
  });

  it("keeps Start of <SuggestFeatureButton /> disabled for an idea of blank spaces", () => {
    render(<SuggestFeatureButton />);
    const dialog = open();

    fireEvent.change(
      within(dialog).getByRole("textbox", { name: "Your idea" }),
      {
        target: { value: "   " },
      },
    );

    expect(
      within(dialog).getByRole("button", { name: "Start" }),
    ).toBeDisabled();
  });

  it("asks the rounds of onNext until <SuggestFeatureButton /> has nothing left to ask", async () => {
    const handleNext = oneRound();
    render(<SuggestFeatureButton onNext={handleNext} />);
    const dialog = open();
    describeIdea(dialog);

    fireEvent.click(within(dialog).getByRole("button", { name: "Start" }));
    const who = await within(dialog).findByRole("group", {
      name: "Who gets the message?",
    });
    const when = within(dialog).getByRole("group", {
      name: "When is it sent?",
    });

    expect(handleNext).toHaveBeenCalledTimes(1);
    expect(handleNext).toHaveBeenLastCalledWith({
      description: IDEA,
      answers: [],
    });
    expect(within(who).getAllByRole("radio")).toHaveLength(2);
    expect(
      within(dialog).getByRole("button", { name: "Continue" }),
    ).toBeDisabled();

    fireEvent.click(within(who).getByRole("radio", { name: "Customer" }));

    expect(
      within(dialog).getByRole("button", { name: "Continue" }),
    ).toBeDisabled();

    fireEvent.click(within(when).getByRole("radio", { name: "On leaving" }));
    fireEvent.click(within(dialog).getByRole("button", { name: "Continue" }));

    expect(
      await within(dialog).findByText("Thanks! We got your suggestion."),
    ).toBeInTheDocument();
    expect(handleNext).toHaveBeenCalledTimes(2);
    expect(handleNext).toHaveBeenLastCalledWith({
      description: IDEA,
      answers: [
        { id: "who", question: "Who gets the message?", answer: "Customer" },
        { id: "when", question: "When is it sent?", answer: "On leaving" },
      ],
    });

    fireEvent.click(within(dialog).getByRole("button", { name: "Done" }));

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("shows a spinner while onNext of <SuggestFeatureButton /> runs", async () => {
    let answer: (questions: FeatureQuestion[]) => void = () => {};
    const handleNext = vi.fn(
      () =>
        new Promise<FeatureQuestion[]>((resolve) => {
          answer = resolve;
        }),
    );
    render(<SuggestFeatureButton onNext={handleNext} />);
    const dialog = open();
    describeIdea(dialog);

    fireEvent.click(within(dialog).getByRole("button", { name: "Start" }));

    expect(
      within(dialog).getByRole("status", { name: "Loading" }),
    ).toBeInTheDocument();
    expect(
      within(dialog).getByRole("button", { name: "Start" }),
    ).toBeDisabled();

    await act(async () => {
      answer([]);
    });

    expect(within(dialog).queryByRole("status")).not.toBeInTheDocument();
  });

  it("sends an error toast when onNext of <SuggestFeatureButton /> fails, and lets the user try again", async () => {
    const handleNext = vi
      .fn()
      .mockRejectedValueOnce(new Error("offline"))
      .mockResolvedValueOnce([]);
    render(<SuggestFeatureButton onNext={handleNext} />);
    const dialog = open();
    describeIdea(dialog);

    fireEvent.click(within(dialog).getByRole("button", { name: "Start" }));

    await waitFor(() => {
      expect(useToastStore.getState().toasts).toHaveLength(1);
    });
    const [toast] = useToastStore.getState().toasts;

    expect(toast?.type).toBe("error");
    expect(toast?.message).toBe("Could not send your answers. Try again.");
    expect(
      within(dialog).getByRole("textbox", { name: "Your idea" }),
    ).toHaveValue(IDEA);

    fireEvent.click(within(dialog).getByRole("button", { name: "Start" }));

    expect(
      await within(dialog).findByText("Thanks! We got your suggestion."),
    ).toBeInTheDocument();
  });

  it("goes from the idea to the thanks when <SuggestFeatureButton /> has no onNext", async () => {
    render(<SuggestFeatureButton />);
    const dialog = open();
    describeIdea(dialog);

    fireEvent.click(within(dialog).getByRole("button", { name: "Start" }));

    expect(
      await within(dialog).findByText("Thanks! We got your suggestion."),
    ).toBeInTheDocument();
  });

  it("starts over when <SuggestFeatureButton /> opens again", () => {
    render(<SuggestFeatureButton />);
    describeIdea(open());

    fireEvent.click(screen.getByRole("button", { name: "Close" }));
    const dialog = open();

    expect(
      within(dialog).getByRole("textbox", { name: "Your idea" }),
    ).toHaveValue("");
  });
});

describe("<SuggestFeatureButton /> - Custom Props", () => {
  it("renders <SuggestFeatureButton /> with all its props", async () => {
    render(
      <SuggestFeatureButton
        label="Sugerir funcionalidade"
        iconOnly
        size="lg"
        title="Nova funcionalidade"
        intro="Conte o que você quer que o app faça."
        descriptionLabel="Sua ideia"
        startLabel="Começar"
        continueLabel="Continuar"
        loadingLabel="Carregando"
        thanks="Recebemos sua sugestão."
        closeLabel="Fechar"
        errorMessage="Não deu pra enviar."
        onNext={oneRound()}
      />,
    );
    const button = screen.getByRole("button", {
      name: "Sugerir funcionalidade",
    });

    expect(button).toHaveAttribute("aria-label", "Sugerir funcionalidade");
    expect(button).toHaveTextContent("");

    const dialog = open("Sugerir funcionalidade");

    expect(dialog).toHaveAccessibleName("Nova funcionalidade");
    expect(
      within(dialog).getByText("Conte o que você quer que o app faça."),
    ).toBeInTheDocument();

    describeIdea(dialog, "Sua ideia");
    fireEvent.click(within(dialog).getByRole("button", { name: "Começar" }));

    expect(
      within(dialog).getByRole("status", { name: "Carregando" }),
    ).toBeInTheDocument();

    const who = await within(dialog).findByRole("group", {
      name: "Who gets the message?",
    });
    const when = within(dialog).getByRole("group", {
      name: "When is it sent?",
    });
    fireEvent.click(within(who).getByRole("radio", { name: "Driver" }));
    fireEvent.click(within(when).getByRole("radio", { name: "On arriving" }));
    fireEvent.click(within(dialog).getByRole("button", { name: "Continuar" }));

    expect(
      await within(dialog).findByText("Recebemos sua sugestão."),
    ).toBeInTheDocument();

    fireEvent.click(within(dialog).getByRole("button", { name: "Fechar" }));

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("renders <SuggestFeatureButton /> with modal false", () => {
    render(<SuggestFeatureButton modal={false} />);

    fireEvent.click(screen.getByRole("button", { name: "Suggest a feature" }));

    expect(useAppStore.getState().isModalOpen("zljs-suggest-feature")).toBe(
      true,
    );
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("renders <SuggestFeatureButton /> with a label and no title", () => {
    render(<SuggestFeatureButton label="Sugerir" />);

    const dialog = open("Sugerir");

    expect(dialog).toHaveAccessibleName("Sugerir");
  });

  it("sends the errorMessage toast when onNext of <SuggestFeatureButton /> fails", async () => {
    render(
      <SuggestFeatureButton
        errorMessage="Não deu pra enviar."
        onNext={() => Promise.reject(new Error("offline"))}
      />,
    );
    const dialog = open();
    describeIdea(dialog);

    fireEvent.click(within(dialog).getByRole("button", { name: "Start" }));

    await waitFor(() => {
      expect(useToastStore.getState().toasts).toHaveLength(1);
    });

    expect(useToastStore.getState().toasts[0]?.message).toBe(
      "Não deu pra enviar.",
    );
  });
});

describe("<SuggestFeatureButton /> - Styles", () => {
  it("renders <SuggestFeatureButton /> with size lg", () => {
    render(<SuggestFeatureButton size="lg" />);
    const button = screen.getByRole("button", { name: "Suggest a feature" });

    expect(button).toHaveClass("text-base");
  });

  it("renders <SuggestFeatureButton /> in the color of the text around it", () => {
    render(<SuggestFeatureButton />);
    const button = screen.getByRole("button", { name: "Suggest a feature" });

    expect(button).toHaveClass("text-current");
  });
});
