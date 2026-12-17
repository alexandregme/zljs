import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormProvider } from "@zljs/core";
import { FormTextArea } from "@zljs/rhf";

const TOO_LONG = "Write at most 10 characters";

const schema = z.object({ idea: z.string().max(10, TOO_LONG) });

describe("<FormTextArea /> - Default Props", () => {
  it("renders <FormTextArea /> correctly", () => {
    render(
      <FormProvider onSubmit={() => {}}>
        <FormTextArea name="idea" label="Your idea" />
      </FormProvider>,
    );
    const field = screen.getByRole("textbox", { name: "Your idea" });

    expect(field).toHaveValue("");
    expect(field).toBeEnabled();
    expect(field).toHaveAttribute("rows", "3");
    expect(field).not.toHaveAttribute("placeholder");
    expect(screen.queryByText(/^\d+\/\d+$/)).not.toBeInTheDocument();
    expect(field).not.toHaveAttribute("aria-describedby");
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });

  it("submits the text of <FormTextArea />", async () => {
    const handleSubmit = vi.fn();
    render(
      <FormProvider onSubmit={handleSubmit}>
        <FormTextArea name="idea" label="Your idea" />
        <button type="submit">Send</button>
      </FormProvider>,
    );

    fireEvent.change(screen.getByRole("textbox"), {
      target: { value: "Call reminders" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Send" }));

    await waitFor(() => {
      expect(handleSubmit).toHaveBeenCalledWith(
        { idea: "Call reminders" },
        expect.anything(),
      );
    });
  });
});

describe("<FormTextArea /> - Custom Props", () => {
  it("renders <FormTextArea /> with all its props", () => {
    render(
      <FormProvider onSubmit={() => {}} defaultValues={{ idea: "Remind" }}>
        <FormTextArea
          name="idea"
          label="Your idea"
          placeholder="What should the app do?"
          rows={5}
          maxLength={10}
          disabled
        />
      </FormProvider>,
    );
    const field = screen.getByRole("textbox", { name: "Your idea" });

    expect(field).toHaveValue("Remind");
    expect(field).toHaveAttribute("placeholder", "What should the app do?");
    expect(field).toHaveAttribute("rows", "5");
    expect(field).toBeDisabled();
    expect(screen.getByText("6/10")).toBeInTheDocument();
  });

  it("shows the message of the schema on the submit when <FormTextArea /> passes maxLength, and clears it on the next key", async () => {
    const handleSubmit = vi.fn();
    render(
      <FormProvider onSubmit={handleSubmit} resolver={zodResolver(schema)}>
        <FormTextArea name="idea" label="Your idea" maxLength={10} />
        <button type="submit">Send</button>
      </FormProvider>,
    );
    const field = screen.getByRole("textbox");

    fireEvent.change(field, { target: { value: "Call reminders" } });

    expect(screen.getByText("14/10")).toHaveClass("text-zl-text-soft");
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Send" }));

    expect(await screen.findByRole("alert")).toHaveTextContent(TOO_LONG);
    expect(handleSubmit).not.toHaveBeenCalled();

    fireEvent.change(field, { target: { value: "Reminders" } });

    await waitFor(() => {
      expect(screen.queryByRole("alert")).not.toBeInTheDocument();
    });
  });

  it("shows the message of the schema as the user types past maxLength with mode onChange, and keeps the form from sending", async () => {
    const handleSubmit = vi.fn();
    render(
      <FormProvider
        onSubmit={handleSubmit}
        resolver={zodResolver(schema)}
        mode="onChange"
      >
        <FormTextArea name="idea" label="Your idea" maxLength={10} />
        <button type="submit">Send</button>
      </FormProvider>,
    );
    const field = screen.getByRole("textbox");

    expect(screen.getByText("0/10")).toHaveClass("text-zl-text-soft");
    expect(field).toHaveAccessibleDescription("0/10");

    fireEvent.change(field, { target: { value: "Remind" } });

    expect(screen.getByText("6/10")).toBeInTheDocument();
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();

    // Past the limit the schema's message shows as the user types.
    fireEvent.change(field, { target: { value: "Call reminders" } });

    expect(await screen.findByRole("alert")).toHaveTextContent(TOO_LONG);
    expect(field).toHaveValue("Call reminders");
    expect(field).toHaveAttribute("aria-invalid", "true");
    expect(field).toHaveClass("aria-invalid:border-zl-danger");
    expect(screen.getByText("14/10")).toHaveClass("text-zl-danger");
    expect(field).toHaveAccessibleDescription(`${TOO_LONG} 14/10`);

    fireEvent.click(screen.getByRole("button", { name: "Send" }));

    await waitFor(() => {
      expect(handleSubmit).not.toHaveBeenCalled();
    });

    // Back under the limit, the error goes at once.
    fireEvent.change(field, { target: { value: "Reminders" } });

    await waitFor(() => {
      expect(screen.queryByRole("alert")).not.toBeInTheDocument();
    });
    expect(field).not.toHaveAttribute("aria-invalid");
  });
});

describe("<FormTextArea /> - Styles", () => {
  it("renders the error of <FormTextArea /> at the left and the count at the right of the same line", async () => {
    render(
      <FormProvider
        onSubmit={() => {}}
        resolver={zodResolver(schema)}
        mode="onChange"
      >
        <FormTextArea name="idea" label="Your idea" maxLength={10} />
      </FormProvider>,
    );

    fireEvent.change(screen.getByRole("textbox"), {
      target: { value: "Call reminders" },
    });
    const error = await screen.findByRole("alert");
    const count = screen.getByText("14/10");

    expect(count.parentElement).toBe(error.parentElement);
    expect(count.parentElement).toHaveClass("flex", "items-baseline");
    expect(count).toHaveClass("ml-auto", "text-zl-danger");
    expect(screen.getByRole("textbox")).toHaveClass(
      "aria-invalid:border-zl-danger",
    );
  });
});
