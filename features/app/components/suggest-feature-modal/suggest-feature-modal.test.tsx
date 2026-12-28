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
  SuggestFeatureModal,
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
];

// Answers the first call with `ROUND` and the second with no question.
const oneRound = () =>
  vi.fn().mockResolvedValueOnce(ROUND).mockResolvedValueOnce([]);

// The button of the app that opens the modal, which has none of its own.
const open = () => {
  fireEvent.click(screen.getByRole("button", { name: "Suggest a feature" }));
  return screen.getByRole("dialog");
};

// The modal opens through `useAppStore` and the error goes to `useToastStore`,
// which every test shares.
afterEach(() => {
  act(() => {
    useAppStore.setState(appInitialState);
    useToastStore.setState({ toasts: [] });
  });
});

describe("<SuggestFeatureModal /> - Default Props", () => {
  it("renders <SuggestFeatureModal /> correctly", async () => {
    render(
      <>
        <SuggestFeatureButton modal={false} />
        <SuggestFeatureModal />
      </>,
    );
    const dialog = open();

    expect(dialog).toHaveAccessibleName("Suggest a feature");
    expect(
      within(dialog).getByText(
        "Tell us what you want the app to do. We will ask a few questions to understand it.",
      ),
    ).toBeInTheDocument();

    fireEvent.change(
      within(dialog).getByRole("textbox", { name: "Your idea" }),
      { target: { value: IDEA } },
    );
    fireEvent.click(within(dialog).getByRole("button", { name: "Start" }));

    expect(
      await within(dialog).findByText("Thanks! We got your suggestion."),
    ).toBeInTheDocument();

    fireEvent.click(within(dialog).getByRole("button", { name: "Done" }));

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("renders <SuggestFeatureModal /> closed until something opens it", () => {
    render(<SuggestFeatureModal />);

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("keeps the idea of <SuggestFeatureModal /> when the button that opened it leaves", () => {
    const { rerender } = render(
      <>
        <SuggestFeatureButton modal={false} />
        <SuggestFeatureModal />
      </>,
    );
    const dialog = open();
    fireEvent.change(
      within(dialog).getByRole("textbox", { name: "Your idea" }),
      { target: { value: IDEA } },
    );

    rerender(
      <>
        {null}
        <SuggestFeatureModal />
      </>,
    );

    expect(
      within(screen.getByRole("dialog")).getByRole("textbox", {
        name: "Your idea",
      }),
    ).toHaveValue(IDEA);
  });
});

describe("<SuggestFeatureModal /> - Custom Props", () => {
  it("renders <SuggestFeatureModal /> with all its props", async () => {
    const handleNext = oneRound();
    render(
      <>
        <SuggestFeatureButton modal={false} />
        <SuggestFeatureModal
          label="Sugerir funcionalidade"
          title="Nova funcionalidade"
          intro="Conte o que você quer que o app faça."
          descriptionLabel="Sua ideia"
          startLabel="Começar"
          continueLabel="Continuar"
          loadingLabel="Carregando"
          thanks="Recebemos sua sugestão."
          closeLabel="Fechar"
          errorMessage="Não deu pra enviar."
          onNext={handleNext}
        />
      </>,
    );
    const dialog = open();

    expect(dialog).toHaveAccessibleName("Nova funcionalidade");
    expect(
      within(dialog).getByText("Conte o que você quer que o app faça."),
    ).toBeInTheDocument();

    fireEvent.change(
      within(dialog).getByRole("textbox", { name: "Sua ideia" }),
      { target: { value: IDEA } },
    );
    fireEvent.click(within(dialog).getByRole("button", { name: "Começar" }));

    expect(
      within(dialog).getByRole("status", { name: "Carregando" }),
    ).toBeInTheDocument();

    fireEvent.click(
      await within(dialog).findByRole("radio", { name: "Driver" }),
    );
    fireEvent.click(within(dialog).getByRole("button", { name: "Continuar" }));

    expect(
      await within(dialog).findByText("Recebemos sua sugestão."),
    ).toBeInTheDocument();
    expect(handleNext).toHaveBeenCalledTimes(2);

    fireEvent.click(within(dialog).getByRole("button", { name: "Fechar" }));

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("renders <SuggestFeatureModal /> with a label and no title", () => {
    render(
      <>
        <SuggestFeatureButton modal={false} />
        <SuggestFeatureModal label="Sugerir" />
      </>,
    );

    const dialog = open();

    expect(dialog).toHaveAccessibleName("Sugerir");
  });

  it("sends the errorMessage toast when onNext of <SuggestFeatureModal /> fails", async () => {
    render(
      <>
        <SuggestFeatureButton modal={false} />
        <SuggestFeatureModal
          errorMessage="Não deu pra enviar."
          onNext={() => Promise.reject(new Error("offline"))}
        />
      </>,
    );
    const dialog = open();
    fireEvent.change(
      within(dialog).getByRole("textbox", { name: "Your idea" }),
      { target: { value: IDEA } },
    );

    fireEvent.click(within(dialog).getByRole("button", { name: "Start" }));

    await waitFor(() => {
      expect(useToastStore.getState().toasts).toHaveLength(1);
    });

    expect(useToastStore.getState().toasts[0]?.message).toBe(
      "Não deu pra enviar.",
    );
  });
});
