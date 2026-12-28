import type { Decorator, Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, waitFor, within } from "storybook/test";
import type { FeatureQuestion } from "@zljs/core";
import {
  appInitialState,
  SuggestFeatureButton,
  SuggestFeatureModal,
  Toaster,
  useAppStore,
  useToastStore,
} from "@zljs/core";

const IDEA = "Tell the customer when the delivery leaves";

const ROUND: FeatureQuestion[] = [
  {
    id: "who",
    question: "Who gets the message?",
    options: ["The customer", "The driver", "Both"],
  },
];

// One round of questions, then nothing left to ask.
const oneRound = () => {
  let asked = false;

  return (): Promise<FeatureQuestion[]> => {
    const next = asked ? [] : ROUND;
    asked = true;
    return Promise.resolve(next);
  };
};

const noQuestions = () => Promise.resolve([]);

// The button of the page that opens the modal: with `modal={false}` it has
// none of its own.
const WithButton: Decorator = (Story) => (
  <>
    <SuggestFeatureButton label="Open" modal={false} />
    <Story />
    <Toaster />
  </>
);

export default {
  title: "Features/SuggestFeatureModal",
  component: SuggestFeatureModal,
  tags: ["autodocs"],
  // An open modal would cover the docs page and trap its focus: isolate each story.
  parameters: {
    docs: { toc: true, story: { inline: false, height: "520px" } },
  },
  decorators: [WithButton],
  // Every story shares `useAppStore` and `useToastStore`: one can't start with
  // the modal or the toast of another.
  beforeEach: () => {
    useAppStore.setState(appInitialState);
    useToastStore.setState({ toasts: [] });
  },
} satisfies Meta<typeof SuggestFeatureModal>;

type Story = StoryObj<typeof SuggestFeatureModal>;

export const Playground: Story = {
  parameters: {
    docs: {
      description: {
        story:
          "The modal of `SuggestFeatureButton`, apart from the button. A `SuggestFeatureButton` renders its own, so this is only for a page where the button can leave while the modal is open, such as `Navigation`, which swaps the sidebar for the top bar when the screen crosses the width: there the button gets `modal={false}` and only opens this modal, which stays in the page, with what the user wrote. Render one per page. The button belongs to this page. This story opens the modal, so axe checks it.",
      },
    },
  },
  args: { onNext: noQuestions },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Open" }));

    const dialog = await within(document.body).findByRole("dialog", {
      name: "Suggest a feature",
    });

    await expect(
      within(dialog).getByRole("textbox", { name: "Your idea" }),
    ).toBeVisible();
  },
};

export const OnNext: Story = {
  parameters: {
    docs: {
      description: {
        story:
          "`onNext` is the one of `SuggestFeatureButton`: it gets `{ description, answers }` and returns the next round, or no question when there is nothing left to ask. Without it the modal goes from the idea straight to the thanks, and the idea is sent nowhere. This story writes an idea and starts, so axe checks the round.",
      },
    },
  },
  args: { onNext: fn(oneRound()) },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Open" }));
    const dialog = await within(document.body).findByRole("dialog");

    await userEvent.type(within(dialog).getByRole("textbox"), IDEA);
    await userEvent.click(
      within(dialog).getByRole("button", { name: "Start" }),
    );

    await expect(
      await within(dialog).findByRole("group", {
        name: "Who gets the message?",
      }),
    ).toBeVisible();
    await expect(args.onNext).toHaveBeenLastCalledWith({
      description: IDEA,
      answers: [],
    });
  },
};

export const Texts: Story = {
  parameters: {
    docs: {
      description: {
        story:
          "Every text has an English default, so an app in another language passes them all: `title` (by default the `label`, which is `Suggest a feature`), `intro`, `descriptionLabel`, `startLabel`, `continueLabel`, `loadingLabel` (the name of the spinner), `thanks`, `closeLabel` and `errorMessage`, the toast when `onNext` fails, so the app needs a `Toaster`. This story makes `onNext` fail, so axe checks the toast.",
      },
    },
  },
  args: {
    label: "Sugerir funcionalidade",
    title: "Nova funcionalidade",
    intro:
      "Conte o que você quer que o app faça. Vamos fazer algumas perguntas para entender.",
    descriptionLabel: "Sua ideia",
    startLabel: "Começar",
    continueLabel: "Continuar",
    loadingLabel: "Carregando",
    thanks: "Recebemos sua sugestão.",
    closeLabel: "Fechar",
    errorMessage: "Não deu pra enviar. Tente de novo.",
    onNext: () => Promise.reject(new Error("offline")),
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Open" }));
    const dialog = await within(document.body).findByRole("dialog", {
      name: "Nova funcionalidade",
    });

    await userEvent.type(
      within(dialog).getByRole("textbox", { name: "Sua ideia" }),
      "Avisar o cliente quando a entrega sair",
    );
    await userEvent.click(
      within(dialog).getByRole("button", { name: "Começar" }),
    );

    // The toast fades in: axe skips what isn't on the screen yet.
    await waitFor(async () => {
      await expect(
        within(document.body).getByText("Não deu pra enviar. Tente de novo."),
      ).toBeVisible();
    });
  },
};
