# zljs Roadmap

This list tracks potential improvements. Agents must review and update it when new ideas are discussed or implemented.

1. Design tokens export (`tokens` object with typed colors/spacing/radii)
2. Layout primitives (`Stack`, `Inline`, `Grid`, `Spacer`)
3. DataGrid extensions (valueFormatter, typed cellRenderer, loading/empty states)
4. Form feedback primitives (`Label`, `HelperText`, `Field` wrappers)
5. Modal enhancements (size prop, footer slot, closeOnOverlayClick)
6. Notification hooks (`useToast` with typed variants + preset `Toaster`)
7. `RadioGroup` (`label`, `name`, `error` and `options` as on `Select`), so an error shows once and is linked to the whole group. Until then `Radio` has no `error`: apps use `fieldset`, `legend` and `Error`
8. `Link` with `target="_blank"`: validate whether it should set `rel`. `noopener` keeps the opened page from reaching the app's tab through `window.opener`, but browsers already apply it to every `_blank` since about 2021, so it only covers old ones. `noreferrer` hides the app's URL from the destination, which is a choice, not a protection, and gets in the way of an app that wants the destination to see where the visit came from. Options: set nothing (today), set `noopener` only, or take a `rel` prop

---

## Forms

1. Shared type for `label` or `aria-label`: `InputName`, `SelectName`, `TextAreaName` and `RadioName` are four copies of it
2. Decide whether `label` and `aria-label` can go together. Accepting only one makes it impossible for `aria-label` to leave out the visible text, and it changes the public API
3. `FormInput` doesn't pass `autoComplete` or `required` on to `Input`
4. `FormSelect`, `FormTextArea` and `FormRadio`, with a permanent test of `register`: so far it was only checked with temporary tests
5. `Foundations/Changelog`: version titles (`h2`) and `Migration` (`h4`) aren't bold, because Tailwind's reset removes the weight and Storybook only sets it back on `h1` and `h3`. Needs a rule in `.storybook/storybook.css`, which reaches every docs page
6. `Error` hides JavaScript's `Error` in any file that imports it, so `throw new Error()` would use the component there. Renaming it (`FieldError`) changes the public API, so it waits for a major
7. `Error`: check on a real screen reader whether `role="alert"` plus `aria-describedby` announces the message twice, and how several errors at once sound

Form components still missing, decided from the web platform and not from what the apps use today, in the suggested order:

1. `Fieldset` (`fieldset` + `legend`), then `RadioGroup` (see the list at the top) and `CheckboxGroup`, which solve the error of a group once
2. `Label` and `HelperText` (see "Form feedback primitives" at the top), before the new fields, because each field repeats its own label today
3. More `Input` types: `number`, `tel`, `url` and `search` first, then `date`, `time`, `datetime-local`, `month` and `week`
4. `Switch` (a checkbox with `role="switch"`), `FileInput` (`type="file"`), `Slider` (`type="range"`) and `ColorInput` (`type="color"`)
5. `Select`: `optgroup`, and `multiple`, which changes the type of `value`
6. `Combobox` (select with search, as `datalist` is limited) and `DatePicker` (own calendar, as `type="date"` already covers many cases). They are the largest and need a stable base
7. Code field (OTP), a more specific case
8. `Progress` and `Meter`, which are native too but only show data

---

## Layout

`PageContent` was proposed and left out of the `PageConfig` change, to come back as its own proposal: the content of a page with `title` (`<h1>`), `description`, `actions`, `footer`, spacing and padding, and no landmark. It is what repeats in the pages of `ruralissima-entregas` (pedidos, detalhes, produtos and rota). A page with no title or padding, like a full-screen map, wouldn't use it. An `AppShell` for the tab frame also waits: `RootLayout` would put its header and nav inside `<main>`.

## Tooling

1. Lint rule requiring tests to import components from `@zljs/core`: `no-restricted-imports` regex `^\./[^.]+$` on `*.test.tsx`, ignoring components outside the barrel (`data-grid-status-bar`, `data-grid-toolbar`, `next/`, `rhf/examples/`). Turn it on after every test has been switched, one component at a time
2. Release: publish to npm before pushing the tag and creating the GitHub Release, so a failed publish doesn't leave a version without a package (v1.2.0). Don't use "Re-run" on a failed release: it bumps the version again
3. Run `pnpm test:storybook` in the `project-check` skill
4. Chromatic: send a first build with `pnpm test:visual`, then decide whether it runs in CI (needs the `CHROMATIC_PROJECT_TOKEN` secret and uses snapshot quota)

---

## Accessibility rollout

Goal: every story passes axe with `a11y.test: "error"`, which is on in `.storybook/preview.ts` since the `DataGrid` PR: a new story that fails axe fails `pnpm test:storybook`. `Icon`, `Input`, `Select`, `TextArea`, `Radio`, `Error`, `Toaster` and `DataGrid` are done. The fixes for the components below exist as uncommitted changes in the working tree: review each with `component-check`, then open one PR per component.

1. `Button` (checked, focus outline and story descriptions fixed)
   - Decide whether the type should require `aria-label` on icon-only buttons (changes the public API)
2. `Checkbox` (next): it needs the props of `Input`. `accent-zl-primary` and a real focus outline are already in, and the `border-gray-300` that did nothing is gone
3. Not checked yet: `Heading`, `Spinner`, `Loader`
4. In each PR: bring the tests and stories to the current `component-tests` and `component-check` shape
5. Last PR: turn on the lint rule above

Known problems:

1. `Loader` mounts only while loading, and some screen readers don't announce a `role="status"` inserted that way
2. No stories, so no axe coverage: `FormInput`, `FormProvider`
3. `Modal` still uses a `box-shadow` focus ring (`Checkbox` has a real outline now, with no contrast check in a story yet), which disappears in forced colors mode and has no contrast check. Move it to a real `focus-visible` outline and check it with `focusOutlineContrast` from `test-utils/contrast.ts`, as `Button` and `Input` do. Hover is only checked on `Button`: add `hoverTextContrast` to the others that change color on hover
4. `Button` colored outlines are checked on a white page only: on a dark surface, `primary` and the others can fall under 3:1
5. After the color tokens PR: the focus outlines should use `outline-zl-primary`
6. The border of an unchecked `Radio` is drawn by the browser, so no story can check its contrast
7. `Button` with `variant="link"` has the same 44px touch target as `Link`, and its story doesn't say that stacked ones need 20px between them. Not measured on `Button`: it was measured on `Link`, where a tap on the lower 10px of a link opens the one below

Skills (`zl-ai-toolkit`, `component-check` and `component-tests` still uncommitted):

1. Open the PR for both skills: the rules on required props, grouping, test order and the `Styles` block only exist locally
2. Say whether an explicit `variant` on an icon-only button needs a story
3. Both skills cite `zl:create-component`, which doesn't exist
4. `component-tests`: drop `toBeInTheDocument` after a `getByRole`, which already fails when the element is missing, and keep `not.toThrow` only for components that call the callback themselves

To review later:

1. Go back to the contrast helpers in `test-utils/contrast.ts`, to understand how they work and where they run
   - `colorContrast`: two CSS colors. Used in `Foundations/Colors` `Contrast` (`core/types/colors/colors.stories.tsx`), and `Input` `States` (border) and `Placeholders`
   - `textContrast`: an element's text against the background behind it, blending translucent layers. Used in `Foundations/Colors` `Usage`
   - `hoverTextContrast`: the same, after applying the `:hover` rules read from the stylesheets, because `userEvent.hover` doesn't turn `:hover` on. It throws if it finds no rule. Used in `Button` `Colors`
   - `focusOutlineContrast`: focuses the element and compares its outline with the background. Used in `Button` `Colors` and `Input` `States`
   - They run in a real browser through `pnpm test:storybook`, inside each story's `play`, and not in `pnpm test`: jsdom has no CSS
2. Go back to everything about axe: what it checks, how it runs on the stories (`a11y.test` in `.storybook/preview.ts`) and what it can't see
3. Go back to everything about colors: the theme in `core/styles/colors.css`, the `Foundations/Colors` page and the color rules in the `component-check` skill

---

## Themes

The light and the dark theme came with the theme buttons of `Sidebar` and `TopNav`. Left to check, with the theme switch of the Storybook toolbar:

1. Shadows and borders in the dark theme, component by component. The shadows are still black (`shadow-black/12` on `Card`, `shadow-lg` on `Modal` and on the panels of `TopNav`), so they barely show on a dark page and the border does the work alone. A colored `Card` has a shadow in its own color (`shadow-zl-<color>/20`). Check whether each surface still stands out from the page (`neutral-900` on `neutral-950`), whether `--color-zl-border` (`neutral-700`) is enough between surfaces, and whether the line of `Sidebar` (an inset shadow) and of `TopNav` (a border) should be the same thing. Decide if the shadow needs a theme value of its own
2. `StatsCard` uses `DataColor`, literal colors that don't change with the theme, so its cards stay light on a dark page. Decide whether they get a pair for the dark theme
3. Axe checks the dark theme only where a story renders it: `Foundations/Colors` (`Themes`, `Contrast`, `Usage`, `Neutrals`), `DataGrid` `Playground` and the `Themes` stories of `Sidebar` and `TopNav`. The other stories run in the light theme

---

## Suggest a feature

`SuggestFeatureButton` is in, always shown by `Sidebar`, `TopNav` and `Navigation`, with its texts and `onNext` in `suggest`. Its questions come from the app's `onNext`. Still to come, by the maintainer's choice:

1. An API behind `onNext` that interviews the user, as the `zl:grill` skill of zl-ai-toolkit does, and returns each round
2. A free answer ("Other") on a question, only when the API asks for it
3. A short description under each option, and questions with more than one answer
4. Where a complete suggestion goes: a GitHub issue of the app, its `docs/memory/`, or both

---

## Shared Backend Components (chat-core)

1. Mongo connection module (shared Mongoose config + connection health)
2. Config module (typed env loading + validation)
3. Logger module (structured logs + request correlation id)
4. Request context (per-request metadata, trace ids)
5. Base repository helpers (pagination, soft delete, common filters)
6. Error handling layer (domain errors + HTTP mapping)
7. HTTP client wrapper (timeouts, retries, circuit breaker)
8. Webhook verification utility (signature validation + timestamp)
9. Queue/worker module (background jobs + retries)
10. Rate limiting guard/interceptor
11. Health check endpoints (DB, external APIs)
12. Audit trail service (who/when/what changes)

---

## Shared Frontend Components (dashboard apps)

1. Page shell layout (header, breadcrumb, action bar)
2. Empty/Loading/State views (standardized UX)
3. DataGrid wrappers (filters, column presets, export)
4. Form sections (FieldGroup + validation summary)
5. Status badges (stages, health, severity)
6. KPI cards (stats variants + trend indicators)
7. Modal variants (confirm, form, detail)
8. Side panel/drawer (details + quick actions)
9. Notification banner (global alerts)
10. Contact actions (WhatsApp/chat/call buttons)

---

## Shared Backend Components (API services)

1. Auth module (JWT + roles + permissions)
2. Config module (typed env + validation)
3. Logger module (structured logs + correlation id)
4. Error handling (domain errors + HTTP mapping)
5. Database module (connection + health checks)
6. Cache layer (Redis client + helpers)
7. File storage adapter (S3/local abstraction)
8. Webhook utilities (signature validation + retries)
9. HTTP client wrapper (timeouts + retries)
10. Audit trail (who/when/what changes)
