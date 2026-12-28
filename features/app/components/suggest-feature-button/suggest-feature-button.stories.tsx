import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, waitFor, within } from "storybook/test";
import { focusOutlineContrast, hoverTextContrast } from "@test-utils";
import type { FeatureQuestion } from "@zljs/core";
import {
  appInitialState,
  SuggestFeatureButton,
  SuggestFeatureModal,
  Toaster,
  useAppStore,
  useToastStore,
} from "@zljs/core";

export default {
  title: "Features/SuggestFeatureButton",
  component: SuggestFeatureButton,
  tags: ["autodocs"],
  // An open modal would cover the docs page and trap its focus: isolate each story.
  parameters: {
    docs: { toc: true, story: { inline: false, height: "520px" } },
  },
  // Every story shares `useAppStore` and `useToastStore`: one can't start with
  // the modal or the toast of another.
  beforeEach: () => {
    useAppStore.setState(appInitialState);
    useToastStore.setState({ toasts: [] });
  },
} satisfies Meta<typeof SuggestFeatureButton>;

const sizes = ["sm", "md", "lg"] as const;

const IDEA = "Tell the customer when the delivery leaves";

const ROUND: FeatureQuestion[] = [
  {
    id: "who",
    question: "Who gets the message?",
    options: ["The customer", "The driver", "Both"],
  },
  {
    id: "when",
    question: "When is it sent?",
    options: ["When the delivery leaves", "When it is 10 minutes away"],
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

type Story = StoryObj<typeof SuggestFeatureButton>;

export const Playground: Story = {
  parameters: {
    docs: {
      description: {
        story:
          "A button that asks the user for a feature. A click opens a modal with a text and a field for the idea. Each round of questions after it comes from `onNext`, which gets the idea and every answer so far and returns the next questions, each answered by picking one of its options. Today the app returns a fixed list; later the same function calls an API that interviews the user. No question means the suggestion is complete, and the modal thanks the user. Without `onNext` the modal goes from the idea straight to the thanks, and the idea is sent nowhere. It takes the color of the text around it, so it works on a light or a dark surface.",
      },
    },
  },
  args: { onNext: noQuestions },
  play: async ({ canvas }) => {
    const button = canvas.getByRole("button", { name: "Suggest a feature" });

    await expect(focusOutlineContrast(button)).toBeGreaterThanOrEqual(3);
  },
};

export const States: Story = {
  parameters: {
    docs: {
      description: {
        story:
          "`iconOnly` shows the icon alone, for a place with no room for the text, such as a collapsed sidebar: `label` is then only the accessible name of the button. Without it the button shows `label` beside the icon. This story shows both on a dark surface.",
      },
    },
  },
  args: { onNext: noQuestions },
  render: (args) => (
    <div className="flex items-center gap-2 bg-neutral-800 p-4 text-neutral-300">
      <SuggestFeatureButton {...args} />
      <SuggestFeatureButton {...args} label="Suggest" iconOnly />
    </div>
  ),
  play: async ({ canvas }) => {
    const iconOnly = canvas.getByRole("button", { name: "Suggest" });
    const withLabel = canvas.getByRole("button", { name: "Suggest a feature" });

    await expect(withLabel).toHaveTextContent("Suggest a feature");
    await expect(iconOnly).toHaveTextContent("");
    await expect(focusOutlineContrast(iconOnly)).toBeGreaterThanOrEqual(3);
    await expect(focusOutlineContrast(withLabel)).toBeGreaterThanOrEqual(3);
    await expect(hoverTextContrast(iconOnly)).toBeGreaterThanOrEqual(3);
    await expect(hoverTextContrast(withLabel)).toBeGreaterThanOrEqual(4.5);
  },
};

export const Sizes: Story = {
  parameters: {
    docs: {
      description: {
        story:
          "`size` is the size of the button: `sm`, `md` (the default) and `lg`. Use `lg` on a touch screen.",
      },
      story: { inline: true },
    },
  },
  args: { onNext: noQuestions },
  render: (args) => (
    <div className="flex items-center gap-2">
      {sizes.map((size) => (
        <SuggestFeatureButton
          key={size}
          {...args}
          size={size}
          label={`Suggest a feature ${size}`}
        />
      ))}
    </div>
  ),
};

export const Modal: Story = {
  parameters: {
    docs: {
      description: {
        story:
          "`modal` says whether the button renders the modal it opens, `true` by default. With `modal={false}` it only opens it, and a `SuggestFeatureModal` somewhere else in the page shows it and takes the texts and `onNext`. That is for a button that can leave the page while the modal is open: the modal stays, with what the user wrote. `Navigation` does it, because it swaps the sidebar for the top bar when the screen crosses the width.",
      },
    },
  },
  args: { modal: false },
  render: (args) => (
    <>
      <SuggestFeatureButton {...args} />
      <SuggestFeatureModal onNext={noQuestions} />
    </>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole("button", { name: "Suggest a feature" }),
    );

    await expect(
      await within(document.body).findAllByRole("dialog"),
    ).toHaveLength(1);
  },
};

export const Rounds: Story = {
  parameters: {
    docs: {
      description: {
        story:
          "The modal opens on `intro` and the field for the idea: `Start` stays disabled until the idea has text. Each round shows every question `onNext` returned, as a group of options, and `Continue` stays disabled until each one has an answer. While `onNext` runs, a spinner shows and the buttons wait. This story writes an idea, starts and shows the round, so axe checks it.",
      },
    },
  },
  args: { onNext: oneRound() },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole("button", { name: "Suggest a feature" }),
    );
    const dialog = await within(document.body).findByRole("dialog", {
      name: "Suggest a feature",
    });

    await userEvent.type(
      within(dialog).getByRole("textbox", { name: "Your idea" }),
      IDEA,
    );
    await userEvent.click(
      within(dialog).getByRole("button", { name: "Start" }),
    );

    const who = await within(dialog).findByRole("group", {
      name: "Who gets the message?",
    });

    await userEvent.click(within(who).getByRole("radio", { name: "Both" }));

    await expect(
      within(dialog).getByRole("button", { name: "Continue" }),
    ).toBeDisabled();
  },
};

export const OnNext: Story = {
  parameters: {
    docs: {
      description: {
        story:
          "`onNext` gets `{ description, answers }`: the idea and every answer so far, each with the `id` and the text of its question and the option picked, in the order they were asked. It returns the next round, or no question when there is nothing left to ask, and the modal shows `thanks` with a button that closes it. This story answers the round and shows the thanks, so axe checks it.",
      },
    },
  },
  args: { onNext: fn(oneRound()) },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole("button", { name: "Suggest a feature" }),
    );
    const dialog = await within(document.body).findByRole("dialog");

    await userEvent.type(within(dialog).getByRole("textbox"), IDEA);
    await userEvent.click(
      within(dialog).getByRole("button", { name: "Start" }),
    );
    await userEvent.click(
      await within(dialog).findByRole("radio", { name: "The customer" }),
    );
    await userEvent.click(
      within(dialog).getByRole("radio", { name: "When the delivery leaves" }),
    );
    await userEvent.click(
      within(dialog).getByRole("button", { name: "Continue" }),
    );

    await expect(
      await within(dialog).findByText("Thanks! We got your suggestion."),
    ).toBeVisible();
    await expect(args.onNext).toHaveBeenLastCalledWith({
      description: IDEA,
      answers: [
        {
          id: "who",
          question: "Who gets the message?",
          answer: "The customer",
        },
        {
          id: "when",
          question: "When is it sent?",
          answer: "When the delivery leaves",
        },
      ],
    });
  },
};

export const Texts: Story = {
  parameters: {
    docs: {
      description: {
        story:
          "Every text has an English default, so an app in another language passes them all: `label`, `title` (by default the `label`), `intro`, `descriptionLabel`, `startLabel`, `continueLabel`, `loadingLabel` (the name of the spinner), `thanks`, `closeLabel` and `errorMessage`, the toast when `onNext` fails, so the app needs a `Toaster`. The user keeps what they wrote or picked and can try again. This story makes `onNext` fail, so axe checks the toast.",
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
  render: (args) => (
    <>
      <SuggestFeatureButton {...args} />
      <Toaster />
    </>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole("button", { name: "Sugerir funcionalidade" }),
    );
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
