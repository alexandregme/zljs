# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

A change that needs action in an app has a **Migration** note. When updating, read every version newer than the one the app has, oldest first. This file ships with the package, in `node_modules/@alexandregme/zljs/CHANGELOG.md`. Versions before 1.8.0 are in the [GitHub Releases](https://github.com/alexandregme/zljs/releases).

## [Unreleased]

### Added

- `SuggestFeatureModal`: the modal of `SuggestFeatureButton`, apart from the button, with the same texts and `onNext`
- `modal` on `SuggestFeatureButton`, `true` by default: with `modal={false}` the button only opens the modal, and a `SuggestFeatureModal` somewhere else in the page shows it, so it stays open when the button leaves the page

### Fixed

- The suggest feature modal of `Navigation` closed, and lost what the user wrote, when the screen crossed the width where the sidebar and the top bar swap, such as on opening the browser's inspector. `Navigation` now renders the modal itself. A `Sidebar` or a `TopNav` used alone is the same as before

## [3.29.0] - 2026-12-17

### Added

- `aria-invalid` and `aria-describedby` on `TextArea`, for a caller that shows its own texts under the field: the first marks it invalid, with a red border, and the second links those texts to it
- `FormTextArea`, in `/rhf`: a `TextArea` registered in the form, which shows the line under the field: the error of the schema at the left and, with `maxLength`, a count such as `12/200` at the right, read with the field by a screen reader, counting from the default values. Give the schema the same limit, such as `z.string().max(200, "...")`: the user can still type past it, and when the form checks the field the schema's message shows, the count and the border turn red, and the form doesn't send
- `mode` on `FormProvider`, passed to `useForm`: when the fields are checked, `"onSubmit"` by default. With `mode="onChange"` an error, such as a text past its limit, shows as the user types

### Changed

- The border of `TextArea` turns red with an `error`

## [3.28.0] - 2026-12-11

### Added

- `rotate` on `Icon`: `0`, `90`, `180` or `270` turns the icon clockwise, with a short transition, none for a user who asks for reduced motion; `270` turns a quarter back, so going between `0` and `270` is a short turn. Turn an icon to show a state, such as a chevron that opens a section, instead of swapping it for another. The `IconRotation` type comes with it
- `iconRotate` on `Button`, passed to `rotate` of its `Icon`: a button that opens and closes something turns its icon instead of swapping it

### Changed

- `Icon` sits in a box of its own that doesn't shrink (`inline-flex`, `shrink-0`): in a flex row it keeps its size, and what is around it doesn't move when it changes or turns
- The collapse button of `Sidebar` turns one `ChevronLeft` when it collapses, instead of swapping it for `ChevronRight`

### Fixed

- `Disclosure` keeps its summary in place when it opens and closes. The native marker of `<details>` swapped a narrow triangle for a wider one, and the summary jumped sideways on every click; it is now a `ChevronRight` `Icon` that turns with `rotate`

## [3.27.0] - 2026-12-10

### Changed

- `label` on `Loader` shows under the spinner, in the color of the text, besides naming the status for screen readers. Without it, nothing shows and the name is still `Loading`

### Fixed

- `Spinner` spins in place in a flex column. The column stretched it as wide as the screen, and the icon circled the whole screen
- An empty `label` on `Spinner` or `Loader`, or one of only spaces, falls back to `Loading`. The status had no name for screen readers

## [3.26.2] - 2026-12-07

### Fixed

- The title and the close button of `Modal` stay on screen when its content is taller than the screen: only the body scrolls, so the user still knows what the modal is about and can close it. The body takes the keyboard focus, so a text with no control in it can be scrolled too

## [3.26.1] - 2026-12-07

### Changed

- The collapse row of `Sidebar` and a `Link` with `variant="tab"`, the tabs of `BottomNav`, are 64px tall, up from 56px for the row and 62px for a tab. On a wide screen that shows both, the line over the collapse button meets the line over `BottomNav`. `BottomNav` grows 2px

## [3.26.0] - 2026-12-06

### Added

- `@alexandregme/zljs/next/config`, a new entry for the configuration of a Next.js app that the server reads. It is built without `"use client"`, so a root layout can read its values
- `viewport`, in `/next/config`: the viewport of an app, with `viewportFit: "cover"`, which draws the page under the safe areas of a phone. `TopNav` and `BottomNav` keep room for them, which measures 0 without it: on an iPhone, `BottomNav` was shorter and left a strip under it, by the home indicator

#### Migration

In the root layout (`src/app/layout.tsx`), export the viewport of zljs: `export { viewport } from "@alexandregme/zljs/next/config"`. An app that already exports its own `viewport` (search for `export const viewport`) spreads it instead, keeping only what it adds, such as `export const viewport: Viewport = { ...zljsViewport, maximumScale: 1 }` with `import { viewport as zljsViewport } from "@alexandregme/zljs/next/config"`

## [3.25.0] - 2026-12-06

### Added

- A `description` on the toasts of `useToastStore`: `error(message, description)`, and the same in `success`, `info`, `warning` and `addToast`, shows a line under the message, such as the reason of an error, which `Copy` copies too
- `BottomNav`: a bar of tabs at the bottom of the screen, for an app installed on a phone, with the surface, line and text of `TopNav`. Each item of `items` takes the `icon`, `label` and `href` of a `SidebarItem` and is a tab, its icon over its label, all as wide; the tab of `activeHref` turns primary, with a soft background behind its icon, and gets `aria-current="page"`. An item with `highlight` stays lit on any page and its icon bounces, while the background behind it stays still; the motion stops with Reduce Motion. `navLabel` names the navigation, `"Sections"` by default. It is not fixed to the screen: it goes last in a column as tall as the screen. The types `BottomNavItem` and `BottomNavProps` come with it
- `variant="tab"` on `Link`: the icon over the label, at least 56px tall, with the safe area of a phone inside the link; with `color="none"` it inherits the text around it and turns to the text color on hover

#### Migration

An app with its own bottom bar, such as a `bottom-nav.tsx` with `usePathname` and a `grid` of `next/link` (search for `safe-area-inset-bottom`), swaps it for `<BottomNav items={...} activeHref={usePathname()} navLabel="..." />`, with its tabs as `{ icon, label, href }` and `highlight: true` on a tab that stays lit, such as a route on the street, and deletes its copy and tests. The column around it (`flex h-dvh flex-col`, the page in `min-h-0 flex-1 overflow-y-auto`) stays in the app

### Changed

- A press outside a `Modal`, and so a `ConnectedModal`, no longer closes it, so a stray tap doesn't lose what the user wrote in it. The close button and the Escape key still do

### Fixed

- The toasts of `Toaster` take a click over an open `Modal`, so `Copy` works on an error a modal caused. The modal turned clicks off on the page around it, the toasts included

## [3.24.1] - 2026-12-03

### Changed

- In `Sidebar` and in the account panel of `TopNav`, and so in `Navigation`, the links of the app come first, the share button, the install button and the suggest button, and the theme buttons follow in a block of their own, set apart by a line
- The text of the options of `Radio` and `Checkbox` can be selected and copied: their labels lost `select-none`. A click on the text still picks the option

## [3.24.0] - 2026-12-02

### Added

- `SuggestFeatureButton`, a button that asks the user for a feature. A click opens a modal with a text and a field for the idea, then each round of questions that `onNext` returns, each answered by picking one of its options, and a thanks when there is nothing left to ask. `onNext` gets the idea and every answer so far: today the app returns its own list, later the same function can call an API that interviews the user. A failed `onNext` shows a toast, so the app needs a `Toaster`. Every text has an English default. The types `SuggestFeatureButtonProps`, `FeatureQuestion`, `FeatureAnswer` and `FeatureSuggestion` come with it
- `Sidebar` and `TopNav`, and so `Navigation`, always show it, over the theme buttons. In a collapsed `Sidebar` only its icon shows. The new optional `suggest` takes its texts and `onNext`. Without `onNext` the modal goes from the idea straight to the thanks, and the idea is sent nowhere
- The `Lightbulb` icon

#### Migration

Every app that renders `Navigation`, `Sidebar` or `TopNav` gets the new button, in English. Find them with `grep -rnE '<(Navigation|Sidebar|TopNav)\b' --include='*.tsx' --exclude-dir=node_modules .`. An app in another language passes the texts in `suggest`, as it does for `share` and `theme`: `label`, `intro`, `descriptionLabel`, `startLabel`, `continueLabel`, `loadingLabel`, `thanks`, `closeLabel` and `errorMessage`, and `title` when it differs from `label`. Pass `onNext` only when the app has somewhere to send the suggestion. Nothing else changes

## [3.23.2] - 2026-11-26

### Fixed

- `Sidebar` and `TopNav`, and so `Navigation`, scrolled away with the page when the page was taller than the screen. They now stay in place, the `Sidebar` at the side and the `TopNav` at the top, while the content scrolls. Nothing to change in the app

## [3.23.1] - 2026-11-25

### Fixed

- Choosing the light or the dark theme changed nothing in an app built by Next.js for production: only the theme of the system worked. That build rewrites `light-dark()` into two variables it switches by itself, and the choice only set `color-scheme`. The choice now sets those variables too, so the theme buttons, `useTheme` and `setTheme` work there. Nothing to change in the app: update and build again

## [3.23.0] - 2026-11-24

### Added

- A dark theme. With no setup an app follows the theme of the device, and the user can choose another: the choice is kept in the browser and `RootLayout` applies it before the page is drawn, so the page never flashes in the wrong theme
- `Sidebar` and `TopNav`, and so `Navigation`, show the theme buttons over the share button: the system, the light and the dark theme, with the one in use marked. In a collapsed `Sidebar` the three become one button that goes to the next theme on each click. `theme` takes their texts: `label`, `systemLabel`, `lightLabel` and `darkLabel`, all with English defaults
- `ThemeToggle`, the buttons `Sidebar` and `TopNav` use, for an app that puts the theme somewhere else, and the type `ThemeToggleProps`. `label` is the accessible name of the group and is required, and `iconOnly` shows the one button
- `useTheme`, the theme the user chose and the function that changes it, for an app that draws its own control, and `setTheme`, the same function for code outside a component. The types `Theme` (`system`, `light` or `dark`) and `UseTheme` come with them
- The neutral colors, for the page and what sits on it: `--color-zl-page`, `--color-zl-surface`, `--color-zl-surface-muted`, `--color-zl-surface-hover`, `--color-zl-border`, `--color-zl-border-strong`, `--color-zl-text` and `--color-zl-text-soft`. An app uses them in its own pages (`bg-zl-surface`, `text-zl-text-soft`, `border-zl-border`) so they follow the theme
- `aria-pressed` on `Button`, for a button that stays on, such as the chosen one of a group. `ghost` draws it with a background
- `Icon` has the `Monitor`, `Sun` and `Moon` icons
- Storybook has a theme switch in its toolbar

### Changed

- Every `--color-zl-*` value is a `light-dark()` pair: the first color for the light theme and the second for the dark. The light values are the ones the components had, so nothing changes on a device in the light theme. In the dark theme the colors are lighter, `-strong` and `-hover` get lighter instead of darker, and `-on` is near black instead of white
- The components use the neutral colors where they had fixed grays, so `Card`, `Modal`, `Tabs`, `Disclosure`, `DataGrid`, the toasts, the fields and the neutral `Button` follow the theme. The tints of a colored `Modal` and of a toast are mixed with the surface instead of with white
- `Sidebar` and `TopNav` follow the theme: a white surface with a line beside the page in the light theme, where they were dark, and a dark one in the dark theme
- `RootLayout` paints the page: `--color-zl-page` (`gray-50`) behind and `--color-zl-text` (`gray-900`) as the text, where it had no color of its own. It covers a background the app sets on `body`
- The scrollbar thumb uses the theme colors, so it shows on a light and on a dark page
- The styles set `color-scheme: light dark` on `:root`, which also turns the scrollbars and the native fields of the browser with the theme
- The dark theme needs a browser with the CSS `light-dark()` function: Chrome 123, Safari 17.5 and Firefox 120, or newer

#### Migration

After updating, the app follows the theme of the device, so on a device in the dark theme it is dark. Do one of the two:

1. **Keep the app light until its pages are ready.** After the import of the styles, in the app's CSS, add `:root { color-scheme: light; }`. The system theme is then always the light one. The theme buttons still let the user choose the dark one.
2. **Make the app's own pages follow the theme.**
   - Find the fixed colors: search the app's source for `bg-white`, `bg-gray-`, `bg-slate-`, `bg-neutral-`, `text-gray-`, `text-slate-`, `text-black`, `border-gray-`, `border-slate-`, and for `background-color` and `color:` in its CSS. Replace each with the neutral value of the same role: `bg-zl-page`, `bg-zl-surface`, `bg-zl-surface-muted`, `text-zl-text`, `text-zl-text-soft`, `text-zl-muted`, `border-zl-border` or `border-zl-border-strong`. A color that is the same in both themes on purpose, such as white text on a photo, stays.
   - Remove a `background-color` set on `html` or `body`: `RootLayout` now paints the page. To change the color of the page, set `--color-zl-page` in `@theme`.
   - Find the colors the app redefines: search its CSS for `--color-zl-`. Give each a pair, `light-dark(<light>, <dark>)`, as in `--color-zl-primary: light-dark(#2e7d32, #81c784);`. A single color is used in both themes: one dark enough for text on a light page is too dark on a dark one, and as a button it gets near black text in the dark theme. Check the pair against the minimums in the `Foundations/Colors` page of the Storybook.

An app in another language passes the texts of the theme buttons: `theme={{ label: "Tema", systemLabel: "Sistema", lightLabel: "Claro", darkLabel: "Escuro" }}` on `Navigation`, `Sidebar` or `TopNav`. What stays: the names of the existing values, the classes of the components and their props.

### Fixed

- `Checkbox` draws keyboard focus with an outline in the `primary` color, as `Radio` does. It had a ring in a fixed blue, which an app with its own `primary` didn't change and forced colors mode dropped

## [3.22.0] - 2026-11-24

### Added

- `Icon` has the `SiSupabase` icon

## [3.21.0] - 2026-11-21

### Added

- `Disclosure`: a line that opens and closes what is under it, made with the native `details` element. `summary` is the line that always shows and `children` is what it hides. `defaultOpen` starts it open, and `variant="outlined"` draws a border around it, for an item of a list. The types `DisclosureProps` and `DisclosureVariant` come with it

## [3.20.0] - 2026-11-21

### Added

- `size="xl"` on `Icon`: 32px, for an icon that stands alone, such as a shortcut. The type `IconSize` is the sizes `Icon` takes: `Size` and `xl`
- `Icon` has the `SiVercel` icon

## [3.19.0] - 2026-11-20

### Added

- `Sidebar` and `TopNav`, and so `Navigation`, show a share button: it shares the address of the app, so the user can send it to someone who then logs in and asks for access. On a phone a tap opens the share dialog of the browser. In a browser with no share dialog a click copies the address and a success toast says so. In `Sidebar` it has its own line over the user, and collapsed it shows only its icon. In `TopNav` it is the first line of the account panel. `share` takes its texts (`label`, `copiedMessage` and `errorMessage`) and what goes with the address: `title`, by default the title of the page, and `text`. The address is always the origin of the page, the app itself
- `ShareAppButton`, the button `Sidebar` and `TopNav` use, for an app that puts the share somewhere else, and the type `ShareAppButtonProps`. `label` is its text and is required
- `iconOnly` on `InstallAppButton` and `ShareAppButton`: it shows the icon alone, with `label` as the accessible name, for a place with no room for the text, such as a collapsed sidebar
- `Icon` has the `Share2` icon

### Changed

- `InstallAppButton` shows its `label` beside the icon, and `label` is now required: it had the default `Install app` and was only the accessible name of an icon button. `iconOnly` gives the icon alone back
- The account panel of `TopNav` has two rows. The install button left the row of the user and the logout button: it now has its own line over them, after the share button, and shows its `label` beside the icon

#### Migration

An app that renders `InstallAppButton` itself, outside `TopNav` and `Navigation`:

- Pass `label`, or `tsc` fails on the missing prop: `<InstallAppButton label="Install app" … />`. Find where with `grep -rn "<InstallAppButton" app src pages`
- The button now shows the text. Where only the icon fits, also pass `iconOnly`

An app that uses `Sidebar`, `TopNav` or `Navigation` gets the share button when it updates:

- An app in another language passes `share={{ label, copiedMessage, errorMessage }}`, or the button and its toasts are in English. Find where with `grep -rnE "<(Sidebar|TopNav|Navigation)" app src pages`
- The toasts need a `Toaster` in the app, the same one the logout error already needs
- The address shared is the origin of the page, the app itself. An app that wants a text to go with it, such as how to ask for access, passes `share={{ text }}`

## [3.18.0] - 2026-11-19

### Added

- `Toaster`: `toast.error` and `toast.warning` (and the `useToastStore` toasts of those types) show a `Copy` button when the message is text. It copies the message and its text `description`, then reads `Copied` and keeps the toast open. An `action` passed by the app replaces it

## [3.17.0] - 2026-11-19

### Added

- `Icon` has the `Settings` (gear) and `SiGithub` icons

## [3.16.0] - 2026-11-19

### Added

- `target` on `Link`, as on an HTML link: `_blank` opens a new tab, for a link that leaves the app

## [3.15.0] - 2026-11-18

### Added

- `TopNav`, and so `Navigation` on a small screen, shows an install button before the logout button in the account panel: it puts the app on the home screen of the phone, to open like an installed app. It only shows when the browser can do it. Where the browser offers the install (Chrome on Android), a tap shows its install dialog. On an iPhone a tap opens a modal with the steps. Opened from the home screen, or in a browser that can't install, there is no button. `install` takes its texts: `label`, `instructionsTitle` and `instructions`
- `useInstallApp` and `InstallAppButton`, the hook and the button `TopNav` uses, for an app that puts the install somewhere else
- `Icon` has the `Download` icon

#### Migration

An app that uses `TopNav` or `Navigation` gets the install button when it updates:

- An app in another language passes `install={{ label, instructionsTitle, instructions }}`, or the button and its modal are in English. Find where with `grep -rnE "<(TopNav|Navigation)" app src pages`
- Chrome on Android only offers the install to an app with a web app manifest, so without one the button never shows there. In Next.js, add `app/manifest.ts` with `name`, `icons` (192px and 512px), `start_url` and `display: "standalone"`
- On an iPhone the button shows with or without a manifest. Without one, the app opens from the home screen inside the browser

## [3.14.0] - 2026-11-12

### Added

- `RootLayout` counts the page views with [Vercel Web Analytics](https://vercel.com/docs/analytics): it renders `Analytics` from `@vercel/analytics/next`, which zljs now installs, so an app has nothing to install or import. It adds a script to the document and nothing to the page. It is always on. In development it sends nothing and stays silent in the console

#### Migration

An app that uses `RootLayout` starts loading the analytics script when it updates:

- Enable Web Analytics in the project on Vercel (Analytics tab), then deploy. Until it is enabled the script answers 404 and nothing is counted
- An app that already renders `<Analytics />` from `@vercel/analytics` itself: remove its own, or the views are counted by two components. Find it with `grep -rn "@vercel/analytics" app src pages`

## [3.13.1] - 2026-11-12

### Fixed

- The open panels of `TopNav`, the menu and the account, showed under what a page layers on itself, such as a filter over a map. They are now `z-40`, so a page can layer its own content up to `z-30` under them
- `Modal` showed under anything with a `z-index`, such as the account panel of `TopNav` the logout modal opens from. It is now `z-50`, over the page and the panels
- `Loader` is now `z-60`, so it still covers an open modal

## [3.13.0] - 2026-11-12

### Changed

- `TopNav` doesn't show the menu button when no section has a link, such as with `sections={[]}`: there was nothing for it to open. The home link stays in the middle of the bar. It is for an app that reaches its pages another way, such as tabs at the bottom, and wants only the name of the app and the account at the top. `Navigation` on a small screen follows it

## [3.11.0] - 2026-11-12

### Added

- `TopNav`, the navigation of a small screen, where `Sidebar` doesn't fit: a bar at the top of the page with a menu button on the left, the home link in the middle and an account button on the right. The menu button opens the links, and the account button opens the name and the email of the user with the logout button. It takes the same `sections`, `user`, `activeHref`, `homeHref`, `homeLabel`, `navLabel`, `logout` and `onLogout` as `Sidebar`, and `menuLabel` and `accountLabel` name its two buttons
- The type `TopNavProps`
- `Navigation`, the navigation of an app from one set of values: it shows `Sidebar` on a screen from 768px wide and `TopNav` under that, follows the screen as it is resized, and renders only one of the two. It takes the props of both. `mode` is for an app made for one kind of screen: `desktop` always shows `Sidebar` and `mobile` always shows `TopNav`. The app places it: its wrapper is a row from 768px and a column under it
- The types `NavigationProps` and `NavigationMode`
- `useIsDesktop`, the hook `Navigation` decides with: `true` on a screen from 768px wide, the `md` breakpoint of Tailwind, and `false` under that. It follows the screen as it is resized or turned, and is `null` on the server, where there is no screen
- `aria-expanded` on `Button`, for a button that opens and closes something, such as a menu
- `onClick` on `Link`, called on a click, before the navigation, such as to close the menu the link is in
- `size` on `SignOutButton`, the size of the button: `lg` is for a touch screen
- `variant` on `Link`: `inline`, the default, is the link as it was, and `nav` is a row of a menu, 40px tall, with no underline and a translucent background on hover that works on a light or a dark surface
- `active` on `Link`, which marks the link to the current page with `aria-current="page"`, and gives a `nav` link a background
- `aria-label` on `Link`, the name of a link whose children have no text, such as only an icon
- The type `LinkVariant`
- `onSignOut` on `SignOutButton`: the app's own function, called when the user confirms in the modal, instead of the adapter of `AuthProvider`. With it the button needs no `AuthProvider`, so an app whose auth doesn't come from zljs can use it. A function that throws or rejects shows the `errorMessage` toast
- `logout` on `Sidebar`, the texts of its logout button and of the modal it opens: `label`, `confirmTitle`, `confirmLabel`, `cancelLabel` and `errorMessage`, all with English defaults
- `navLabel` and `expandLabel` on `Sidebar`, the accessible names of the navigation and of the collapse button while collapsed. They were fixed in English, and those are now the defaults: `Main navigation` and `Expand sidebar`

### Changed

- The logout button of `Sidebar` is a `SignOutButton`. A click opens a modal that asks first, and `onLogout` is called only when the user confirms. `onLogout` may return a promise, and one that rejects shows an error toast, so the app needs a `Toaster`. The default name of the button is `Sign out`, it was `Logout`
- The links of `Sidebar` are `Link` with `variant="nav"`. Their text takes the color of the sidebar, also on hover and when active, where it was gray and turned white. Collapsed, the labels are no longer rendered, where they faded out, and each link keeps its name
- `SignOutButton` takes the color of the text around it, so it works on a dark surface. It was gray
- The collapse button of `Sidebar` always has an `aria-label`: `collapseLabel` while expanded, `expandLabel` while collapsed

#### Migration

- A test of the app that finds the logout button of `Sidebar` by the name `Logout`: the name is now `Sign out`, or what the app passes in `logout.label`. To keep the old name, pass `logout={{ label: "Logout" }}`
- A test that clicks the logout button and expects `onLogout` to be called: also click the confirm button of the modal, named `Sign out` by default
- An `onLogout` that asks for confirmation on its own, such as with `window.confirm`: remove the question, the modal already asks

### Fixed

- `Sidebar` is as tall as the visible part of the screen (`100dvh`). It was `100vh`, which on a phone is taller than what the browser shows, so the collapse button ended up under the browser's bar

## [3.10.0] - 2026-11-12

### Added

- `Tabs`, which splits a page into panels and shows one at a time. It takes `tabs`, each with an `id`, a `label`, its panel in `children`, and optionally a `subtitle` under the label and a `count` at the right edge of the tab, and an `aria-label` that names the list. `defaultTab` picks the tab selected at first, and `onChange` is called with the `id` of the tab the user selects. A border goes around the tabs and the panel. Only the selected panel is rendered, and the URL doesn't change. In a parent with a height, the panel fills what the list of tabs leaves
- The types `TabsProps` and `TabsItem`
- `@radix-ui/react-tabs` as a dependency

## [3.9.0] - 2026-11-12

### Changed

- `DataGrid` takes what is left of a flex column when it is a direct child of one, such as under a page header, so an app needs no wrapper with a height around it. In a parent with a height it fills it, as before

## [3.8.0] - 2026-11-12

### Added

- `size` on `Tag`: `sm`, the default, is the tag as it was, and `md` and `lg` have larger text and more padding. The remove button follows the size

## [3.7.0] - 2026-11-11

### Added

- `Authorized`, the wall in front of an app: a signed-out user sees `Login`, a signed-in user without access to this app (`hasAccess` on `AuthUser`, set by the adapter, such as after an admin approves) sees `AccessPending`, and a user with access sees the app. `login` and `accessPending` take the props of the two screens. Roles are a separate check: with `roles`, the user also needs one of them in this app. The type `AuthorizedProps` types what an app passes to it

## [3.6.0] - 2026-11-11

### Added

- `AccessPending`, the screen of a user who signed in and has no access to the app yet. It shows the email of the account and a `SignOutButton`. Every text has an English default: `title`, `message`, `signOutLabel`, and the `confirmTitle`, `confirmLabel`, `cancelLabel` and `errorMessage` of the sign-out

## [3.5.0] - 2026-11-11

### Added

- `Login`, the sign-in screen of an app, shared like `NotFound`. It takes `vendor`, the auth vendor behind the app's adapter (today only `supabase`), and `providers`, the OAuth providers the app turned on, and shows one button for each. A click calls `signInWithOAuth` of the adapter, and a failed sign-in fires an error toast. Every text has an English default: `title`, `message`, `providerLabel` and `errorMessage`
- The types `LoginVendor` and `LoginProvider`, to type the `vendor` and `providers` an app passes to `Login`

## [3.4.0] - 2026-11-10

### Added

- `SignOutButton`, an icon button that signs the user out through the adapter. A click opens a `danger` modal that asks first, with the texts the button gets: `confirmTitle`, `confirmLabel` and `cancelLabel`. A failed sign-out fires an error toast with `errorMessage`

## [3.3.0] - 2026-11-10

### Added

- Authentication that doesn't depend on a provider. `AuthProvider` takes an `adapter` (`AuthAdapter`), which connects to the app's auth provider, and an `appId`, the key of the app in each user's `roles`, so the same users sign in to several apps with a role in each
- `useAuth`, which returns `status` (`loading`, `authenticated` or `unauthenticated`), `user`, `role` in this app, and the sign-in methods: `signInWithOAuth`, `signInWithPassword`, `signInWithMagicLink` and `signOut`
- `getAuthSession`, which returns the session to code outside React, such as a thunk
- The types `AuthAdapter` and `AuthSession`, the contract an app implements to connect its provider
- `auth` on `ZustandProviders` and `AppProviders`, with the `adapter` and `appId` of `AuthProvider`, which mounts `AuthProvider` so the app doesn't. Without `auth`, nothing of auth is mounted
- `color` on `Modal` and `ConnectedModal`, a semantic color for the title and a light background in that color, such as `danger` for a question that can't be undone. `none`, the default, keeps the modal as it was

## [3.2.0] - 2026-11-10

### Added

- `PageWrapper`, in `@alexandregme/zljs/next`, the frame of a page with a single block in the middle, such as a sign-in card: it takes the height of the screen, centers its children and keeps them narrow

## [3.1.0] - 2026-11-10

### Added

- `size="xs"` on `Modal` and `ConnectedModal`, the smallest width, for a short question and its buttons

## [3.0.0] - 2026-11-10

### Added

- Modals on `useAppStore`: `openModal`, `openModalWithPayload`, `closeModal`, `isModalOpen` and `getModalPayload`, each by the id of the modal, which is unique in the app. `modals` has the open ones, by id
- `appInitialState`, the state `useAppStore` starts with. A test resets the store with `useAppStore.setState(appInitialState)`

### Changed

- `ConnectedModal` reads `useAppStore`, the same store as `Loader`. It works as before

### Removed

- `useModalStore` and the types `ModalState` and `ModalEntry`. The modals are on `useAppStore`

#### Migration

Search the app for `useModalStore`. Replace it with `useAppStore`, `isOpen` with `isModalOpen` and `getPayload` with `getModalPayload`. `openModal`, `openModalWithPayload` and `closeModal` keep their names. `modals` is no longer a list: it is an object with the open modals by id, so code that reads it directly uses `isModalOpen`.

## [2.3.0] - 2026-11-10

### Added

- `ZustandProviders`, with every provider of zljs that needs neither Redux nor a framework: `Loader` and `Toaster`, always on. It works in any React app

### Changed

- `AppProviders` renders `ZustandProviders` inside the Redux store. It renders the same as before
- `Loader`, `Toaster`, `toast`, `useAppStore` and `useToastStore` moved to `features/`, the components that come with their own state. The exports are the same

## [2.2.0] - 2026-11-10

### Added

- `Card`, a surface with a border, rounded corners and a soft shadow, which groups what belongs together. `title`, `titleLevel` and `message` show a header above the children, and `color` sets the border, a light background and the shadow from the theme. It takes the width of its parent

## [2.1.2] - 2026-11-04

### Fixed

- `WhatsAppButton` opens `whatsapp://send` on a phone, the scheme in Meta's iOS docs. It opened `whatsapp-business://send`, which is in no official doc: on an iPhone with WhatsApp Business installed, Safari said the address was invalid. On Android, a phone with both apps asks which one to use; on an iPhone, iOS picks one of them

## [2.1.0] - 2026-11-03

### Added

- `aria-label` on `DataGrid`, to name the grid for screen readers. It defaults to `Tabela de dados`
- `@ag-grid-community/locale` as a dependency, for the AG Grid texts

### Changed

- AG Grid moved from 35 to 36 (`ag-grid-community`, `ag-grid-react` and `@ag-grid-community/locale` 36.2.0). In Chrome, 35 rendered a `DataGrid` blank (header collapsed, rows at 0px until a window resize) when a grid was destroyed and another created in the same task, such as a route change between two pages with a grid or a Storybook story switch; 36 fixes it. AG Grid 36 also renamed its DOM classes: `ag-body-viewport` is now `ag-grid-scrolling-container`, and `ag-pinned-left-header` is now `.ag-header .ag-grid-pinned-left-cells`
- `DataGrid` has a minimum height of 320px, so its rows show in a parent with no height. A parent with a height smaller than that now overflows
- The AG Grid texts in `DataGrid` are in Brazilian Portuguese, such as `Aplicar` and `Sem linhas para mostrar`
- The accent color of `DataGrid` follows `--color-zl-primary`
- `Limpar todos` in `DataGrid` also clears the search

### Fixed

- The status bar of `DataGrid` holds 4.5:1 on its text, and its filters are separated from the count by a border instead of a `|` that screen readers read out
- The row count of `DataGrid` is a `role="status"` with a name, so it is announced when it changes, and it no longer shows `0 / N` before the grid is ready
- Each remove button of an active filter in `DataGrid` is named after its column, such as `Remover filtro Nome`. They all had the same name
- The buttons of the column filter in `DataGrid` hold 4.5:1, and its controls and the column headers draw a real focus outline, which also shows in forced colors mode
- `width` on a `DataGrid` column is respected. Fitting the columns to their content replaced it
- A filter tag in `DataGrid` shows its value for a number of 0, a range, a date, a filter with no value and combined conditions. These showed raw JSON

### Removed

- The `.ag-theme-alpine` rules in `styles.css`. `DataGrid` never rendered that class, so they had no effect on it

#### Migration

Only for an app that renders its own AG Grid with the `ag-theme-alpine` class and relied on these rules: search for `ag-theme-alpine`, and copy the rules it needs. `DataGrid` needs nothing.

An app that lists `ag-grid-community` or `ag-grid-react` in its own `package.json` must move them to `^36.2.0` too, so a single copy of AG Grid is installed: two copies register their modules twice and warn. Search for `ag-grid` in `package.json`. An app with its own CSS or tests on the AG Grid DOM (`ag-body-viewport`, `ag-center-cols-container`, `ag-pinned-left-header`) must follow the [AG Grid 36 upgrade guide](https://www.ag-grid.com/react-data-grid/upgrading-to-ag-grid-36/). An app that uses only `DataGrid` changes nothing.

## [2.0.1] - 2026-11-03

### Changed

- The colored toasts of `Toaster` follow the `--color-zl-*` theme values: the text is the `-strong` value, the background is the color at 15% over white and the border is the color at 30%. `error` uses `danger`

### Fixed

- `Toaster` holds 4.5:1 on the text of each toast type. The rich colors of Sonner stayed under it on their light backgrounds
- A toast from `useToastStore` no longer replaces a toast from `toast()` that is showing. Both numbered their toasts from 1
- A toast and its close button draw a real focus outline in the text color. Their `box-shadow` ring was about 1.6:1 and disappeared in forced colors mode

## [2.0.0] - 2026-11-03

### Added

- Auxiliary colors `orange`, `pink` and `purple`, with the `AuxiliaryColor` type and the `--color-zl-<color>` and `--color-zl-<color>-strong` theme values. They have no meaning of their own and only `Tag` takes them
- `TagColor` type, and `Tag` takes `primary`, `success`, `danger`, `warning`, `info` and `muted`
- `removeLabel` on `Tag`, to name the remove button when several tags show at once. It defaults to `Remover`

### Changed

- `Tag` follows the `--color-zl-*` theme values: its background is the color at 15% and its text is the `-strong` value. Its default color is `primary`, no longer `blue`
- The remove button of `Tag` takes the text color of the `Tag`, for its icon and its focus outline

### Removed

- The `blue`, `green`, `red`, `yellow` and `gray` colors of `Tag`. `orange` stays. `StatsCard` and `DataColor` keep them

#### Migration

Search the app for `<Tag` and read its props, which can sit on the next lines (`grep -rn -A3 "<Tag"`). Replace `color`: `blue` → `primary`, `green` → `success`, `red` → `danger`, `yellow` → `warning`, `gray` → `muted`. A variable typed `DataColor` that reaches a `Tag` becomes `TagColor`. A test that asserts `bg-*-100` or `text-*-700` on a `Tag` moves to `bg-zl-<color>/15` and `text-zl-<color>-strong`. Don't change `StatsCard`.

## [1.19.1] - 2026-11-03

### Changed

- Collapsed `Sidebar` shows only the logout button in its footer. The avatar, name and email come back when it expands, and the footer and the collapse button keep their height in both states, at 64px and 56px
- The collapse button of `Sidebar` is named by `collapseLabel` while expanded, no longer `Collapse sidebar`, and shows only its icon when collapsed
- `Sidebar` links have fewer elements and look the same: the `Icon` is a direct child of the link, and the home link has no empty `span` when there is no `homeLabel`

#### Migration

Search the app's tests for `Collapse sidebar` and replace it with the value the app passes in `collapseLabel`. `Expand sidebar` stays.

### Fixed

- Collapsed `Sidebar` can log out with a mouse. The button sat outside the visible area, and focusing it with the keyboard scrolled the sidebar sideways, out of view
- `Sidebar` links draw their own focus outline in the text color. They relied on the browser's default, which was 2.53:1 in Chromium
- The active home link of `Sidebar` has `aria-current="page"`, its link is styled like the others, and the avatar initials are hidden from screen readers
- A long email in `Sidebar` is cut with an ellipsis. It ran under the logout button
- The icon of the `Sidebar` collapse button lines up with the link icons, so it is centered when collapsed and doesn't move on toggle. It sat 4px to the right

## [1.19.0] - 2026-11-02

### Added

- `label` on `Spinner`: the name screen readers announce, `Loading` by default

### Changed

- `Spinner` is a status with a name (`role="status"`) and has no color of its own. It was always white, and now inherits the color from around it
- `Loader` draws its spinner in the `primary` color, which holds 3:1 over the overlay on a white page. It was white, at 1.6:1. The `status` role moved from the overlay to the spinner, which takes the `label`

#### Migration

Search the app for `<Spinner`. On a dark surface, set a light text color around it, such as `text-white`. Remove a `role="status"` the app put around a `Spinner`, so there aren't two. `Loader` needs no change.

### Fixed

- `Loader` covers the whole page. It had no position of its own, so it started where it was rendered, below anything before it

## [1.18.1] - 2026-11-02

### Removed

- Parameters in the hash, in `splitURLasPath` and the `query` of `useRouterStore`: `/orders#id=7` now returns `{}`

#### Migration

Search the app for `splitURLasPath` and `setRoute`. A URL with its parameters after `#` now reads them from `window.location.hash`.

### Fixed

- `splitURLasPath` and the `query` of `useRouterStore` lost the query when the URL also had a hash: `/orders?id=7#top` returned `{ top: "" }` and now returns `{ id: "7" }`

## [1.18.0] - 2026-11-02

### Added

- `AppProviders` in `@alexandregme/zljs/next`: the app's global configuration, with the Redux store, `Loader`, `Toaster` and the route in `useRouterStore`. It takes `children`, `reducers`, `coreReducers`, `middlewares` and `preloadedState`
- `PageConfig` in `@alexandregme/zljs/next`: a feature's state configuration, with `title`, `reducers` and `initPage`. It renders only its children

### Changed

- `ReduxProvider` creates a store per mount. It was a single store in the module, which on the server was shared between requests. Props changed after the first render no longer change the reducers. A page's reducers still change with `setDynamicReducers`, which is now required on `ReduxStore`
- `InitPageFunction` moved to `@alexandregme/zljs/next`. Its `dispatch` accepts thunks

### Removed

- `AppWrapper` and `AppWrapperProps`. The route it synced never ran on the App Router, because `next/compat/router` returns `null` there
- `PageWrapper` and `PageWrapperProps`
- `DocumentWrapper` and `DocumentWrapperProps`
- `next-auth` from the peer dependencies. An app that uses it keeps it in its own `package.json`

#### Migration

Search the app for `AppWrapper`, `PageWrapper`, `InitPageFunction` and `DocumentWrapper` imported from `@alexandregme/zljs`. A local component with the same name, as in `ruralissima-diagnostico`, stays.

- `AppWrapper`: use `AppProviders` from `@alexandregme/zljs/next`, with the same `reducers`, `middlewares` and `coreReducers`, in a `'use client'` file of the app, because a Server Component can't pass a function. An app that used the session adds `SessionProvider` from `next-auth/react` around it, and installs `next-auth` if it isn't in its `package.json`
- `PageWrapper`: use `PageConfig` from `@alexandregme/zljs/next`, with the same `title`, `reducers` and `initPage`, and start the file that renders it with `'use client'`
- `InitPageFunction`: import it from `@alexandregme/zljs/next`
- `DocumentWrapper`: write `<html lang="…">` and `<body>` directly in `app/layout.tsx`

## [1.17.0] - 2026-11-02

### Added

- `ReduxProvider`, the new name of `GlobalState`, with the types `ReduxProviderProps` and `ReduxStore`. It behaves the same

### Removed

- `GlobalState`, `GlobalStateProps` and `ExtendedStore`

#### Migration

Search the app for `GlobalState`, `GlobalStateProps` and `ExtendedStore` imported from `@alexandregme/zljs`, and replace them with `ReduxProvider`, `ReduxProviderProps` and `ReduxStore`. The props don't change.

## [1.16.0] - 2026-11-02

### Added

- `Link` in `@alexandregme/zljs/next`: navigates with `next/link` and takes `children`, `href` and `color`, with the `SemanticColor` values. It is always underlined, inherits the font size around it and has a 44px touch target, so keep at least 20px between stacked links
- `NotFound` takes `backLabel`. "Go back home" was fixed, so an app in another language couldn't translate it

### Changed

- `RootLayout` takes the height of the visible screen, with `min-h-dvh` instead of `min-h-screen`, so it doesn't scroll on a phone
- `NotFound` is built with `Heading`, `Text` and `Link`: the title goes from `text-2xl` semibold to `text-3xl` bold, the message uses the theme's `muted`, and the link follows the theme and is always underlined. It navigates with `next/link` instead of reloading the page
- `NotFound` takes the height of the visible screen, with `min-h-dvh` instead of `min-h-screen`, so it doesn't scroll on a phone

### Fixed

- The `404` of `NotFound` had 1.47:1 contrast on white with `text-gray-300`. It now uses the theme's `muted`, which is 4.84:1

## [1.15.0] - 2026-11-02

### Added

- `Icon` takes `color`, with the same `SemanticColor` values as `Text` and `Heading`. With no `color`, or with `none`, it still inherits the color around it

## [1.14.0] - 2026-11-02

### Changed

- The box of a `Checkbox` with `variant="card"` is centered on the height of its content, instead of sitting at the top. With several lines, it is no longer beside the first one

### Fixed

- A checked `Checkbox` uses the theme's `primary` color. It had `text-blue-600`, which does nothing on a native checkbox, so it kept the browser's own color, and an app's theme only reached the border of a `card`

#### Migration

Every `Checkbox` with `variant="card"` looks different, so check those screens. Code only needs a change if it forces the alignment from outside, or if a test asserts `items-start` on the card. To find them, run the commands below from the app's root. The first also finds other components named `Checkbox` and any `variant`, and the last also finds `items-start` set by the app, and those stay as they are:

```sh
grep -rnE -A6 "<Checkbox([[:space:]/>]|$)" . --include='*.tsx' --exclude-dir=node_modules --exclude-dir=.next | grep -E "variant="
grep -rnE "\[&_label\]:items-" . --include='*.ts' --include='*.tsx' --exclude-dir=node_modules --exclude-dir=.next
grep -rnE "items-start" . --include='*.test.*' --exclude-dir=node_modules --exclude-dir=.next
```

Remove a wrapper that only sets `[&_label]:items-center`, and the test that asserts it. In tests, replace `items-start` with `items-center`.

## [1.13.0] - 2026-11-02

### Added

- `Radio` takes `aria-label`, `required`, `onBlur`, `onKeyDown` and `ref`, as `Input` does, so it works with `register` from `react-hook-form`

### Changed

- `Radio` requires `label` or `aria-label` in its type, instead of always `label`
- `Radio` input now sits inside its `<label>`, as on `Checkbox`, so the gap between the circle and the text is clickable too
- `Radio` draws a real `focus-visible` outline in the theme's `primary` color instead of a `focus:ring`, so focus stays visible in forced colors mode

### Fixed

- A checked `Radio` uses the theme's `primary` color. It had `text-blue-600` and `border-gray-300`, which do nothing on a native radio, so it kept the browser's own color
- The label of a disabled `Radio` shows the `not-allowed` cursor instead of `pointer`

#### Migration

Only code that extends `RadioProps`, and tests or selectors that rely on the old structure or classes, need a change. To find them, run the commands below from the app's root. The second also finds other uses of these classes, and those stay as they are:

```sh
grep -rnE "\bRadioProps\b" . --include='*.ts' --include='*.tsx' --exclude-dir=node_modules --exclude-dir=.next
grep -rnE "text-blue-600|focus:ring-blue-500|nextSibling|previousSibling" . --include='*.test.*' --exclude-dir=node_modules --exclude-dir=.next
```

Replace `interface X extends RadioProps` with `type X = RadioProps & { ... }`, because `RadioProps` is now a union. In tests, replace those classes with `accent-zl-primary` and `focus-visible:outline-zl-primary`, and find the radio by role instead of by its position next to the label.

## [1.12.0] - 2026-11-02

### Added

- `TextArea` takes `aria-label`, `name`, `autoComplete`, `required`, `onBlur`, `onKeyDown` and `ref`, as `Input` and `Select` do, so it works with `register` from `react-hook-form`

### Changed

- `TextArea` requires `label` or `aria-label` in its type, instead of always `label`
- `TextArea` draws a real `focus-visible` outline in the theme's `primary` color instead of a `focus:ring`, so focus stays visible in forced colors mode, and an app's own color reaches it
- `TextArea` border is now `gray-500` instead of `gray-300`, for 3:1 contrast, and its placeholder is `gray-500`, for 4.5:1

### Fixed

- `TextArea` with `error` sets `aria-invalid` and points `aria-describedby` to the message, so a screen reader announces both
- `TextArea` uses `resize-y`. It had a class that doesn't exist in Tailwind, so it only resized vertically in apps with Tailwind's base styles

#### Migration

Only code that extends `TextAreaProps` and tests that assert its old classes need a change. To find them, run the commands below from the app's root:

```sh
grep -rnE "\bTextAreaProps\b" . --include='*.ts' --include='*.tsx' --exclude-dir=node_modules --exclude-dir=.next
grep -rnE "border-gray-300|focus:ring-blue-500|focus:border-transparent|resize-vertical" . --include='*.test.*' --exclude-dir=node_modules --exclude-dir=.next
```

Replace `interface X extends TextAreaProps` with `type X = TextAreaProps & { ... }`, because `TextAreaProps` is now a union. In tests, replace those classes with `focus-visible:outline-zl-primary`, `border-gray-500` and `resize-y`.

## [1.11.0] - 2026-11-02

### Added

- `Select` takes `aria-label`, `name`, `autoComplete`, `required`, `onBlur` and `onKeyDown`, and forwards `ref`, as `Input` does, so it works with `register` from `react-hook-form`

### Changed

- `Select` requires `label` or `aria-label` in its type, instead of always `label`
- `Select` draws a real `focus-visible` outline in the theme's `primary` color instead of a `focus:ring`, so focus stays visible in forced colors mode, and an app's own color reaches it
- `Select` border is now `gray-500` instead of `gray-300`, for 3:1 contrast

### Fixed

- `Select` shows its `placeholder` when there is no `value`. It used to start on the first option, so the `placeholder` never showed
- `Select` with `error` sets `aria-invalid` and points `aria-describedby` to the message, so a screen reader announces both

#### Migration

Only a `Select` with a `placeholder` and no `value`, code that extends `SelectProps`, and tests that assert its old classes need a change. To find them, run the commands below from the app's root. The first also finds other components named `Select`, and those stay as they are:

```sh
grep -rnE -A6 "<Select([[:space:]/>]|$)" . --include='*.tsx' --exclude-dir=node_modules --exclude-dir=.next | grep -E "placeholder"
grep -rnE "\bSelectProps\b" . --include='*.ts' --include='*.tsx' --exclude-dir=node_modules --exclude-dir=.next
grep -rnE "border-gray-300|focus:ring-blue-500|focus:border-transparent" . --include='*.test.*' --exclude-dir=node_modules --exclude-dir=.next
```

That `Select` now starts empty, so `onChange` runs only after the user picks an option. If the app counted on the first option being selected, pass it as `value`. Replace `interface X extends SelectProps` with `type X = SelectProps & { ... }`, because `SelectProps` is now a union. In tests, replace those classes with `focus-visible:outline-zl-primary` and `border-gray-500`.

## [1.10.0] - 2026-11-02

### Added

- `Input` takes `autoComplete` and `required`

### Changed

- `Input` requires `label` or `aria-label` in its type, so a field can't be left without a name
- `Input` draws a real `focus-visible` outline in the theme's `primary` color instead of a `focus:ring`, so focus stays visible in forced colors mode, and an app's own color reaches it
- `Input` border is now `gray-500` instead of `gray-300`, for 3:1 contrast, and its placeholder is `gray-500`, for 4.5:1

### Fixed

- `Input` with `error` sets `aria-invalid` and points `aria-describedby` to the message, so a screen reader announces both

#### Migration

Only an `Input` with neither `label` nor `aria-label`, code that extends `InputProps`, and tests that assert its old classes need a change. To find them, run the commands below from the app's root. The first also finds other components named `Input`, and those stay as they are:

```sh
grep -rnE "<Input([[:space:]/>]|$)|\bInputProps\b" . --include='*.ts' --include='*.tsx' --exclude-dir=node_modules --exclude-dir=.next
grep -rnE "border-gray-300|focus:ring-blue-500|focus:border-transparent" . --include='*.test.*' --exclude-dir=node_modules --exclude-dir=.next
```

Give each field a `label`, or an `aria-label` when the context already says what it is. Replace `interface X extends InputProps` with `type X = InputProps & { ... }`, because `InputProps` is now a union. In tests, replace those classes with `focus-visible:outline-zl-primary` and `border-gray-500`.

`FormInput` already requires `label`, so it doesn't change.

## [1.9.0] - 2026-11-02

### Added

- `CHANGELOG.md` now ships with the package, and has a `Foundations/Changelog` page in Storybook

## [1.8.0] - 2026-11-01

### Added

- Theme values for the semantic colors. Apps work with no setup, and can use their own colors by redefining `--color-zl-<color>` after importing the styles. See `Colors` in the README. Only the defaults are checked for contrast
- `Foundations/Colors` page in Storybook

### Changed

- `Button`, `Heading`, `Text`, `Error` and the `Checkbox` card use theme classes such as `text-zl-success` instead of Tailwind shades such as `text-green-700`
- `info` on `Heading` and `Text` is now `cyan-700` instead of `sky-700`
- `Button` and link hovers are now derived from their color, so they are slightly different

#### Migration

Only tests that assert a shade on a zljs component need a change. To find them, run the command below. It also finds classes the app sets itself, and those stay as they are:

```sh
grep -rnE "(hover:)?(text|bg)-(blue|green|red|yellow|sky|cyan|gray)-(\\\\d|[0-9])" src --include='*.test.*'
```

Replace the shade with the class of the `color` being tested, for example `/(^|\s)text-green-\d+/` with `/(^|\s)text-zl-success(\s|$)/`. Then run the app's tests.

| `color`   | `Text`, `Heading`, `link` | Link hover                     | `Button` background | `Button` hover              |
| --------- | ------------------------- | ------------------------------ | ------------------- | --------------------------- |
| `primary` | `text-zl-primary`         | `hover:text-zl-primary-strong` | `bg-zl-primary-bg`  | `hover:bg-zl-primary-hover` |
| `success` | `text-zl-success`         | `hover:text-zl-success-strong` | `bg-zl-success-bg`  | `hover:bg-zl-success-hover` |
| `danger`  | `text-zl-danger`          | `hover:text-zl-danger-strong`  | `bg-zl-danger-bg`   | `hover:bg-zl-danger-hover`  |
| `warning` | `text-zl-warning`         | `hover:text-zl-warning-strong` | `bg-zl-warning-bg`  | `hover:bg-zl-warning-hover` |
| `info`    | `text-zl-info`            | `hover:text-zl-info-strong`    | `bg-zl-info-bg`     | `hover:bg-zl-info-hover`    |
| `muted`   | `text-zl-muted`           | `hover:text-zl-muted-strong`   | `bg-zl-muted-bg`    | `hover:bg-zl-muted-hover`   |

The message of `Error` is `text-zl-danger`. `none` and `ghost` didn't change.

[Unreleased]: https://github.com/alexandregme/zljs/compare/v3.29.0...HEAD
[3.29.0]: https://github.com/alexandregme/zljs/compare/v3.28.0...v3.29.0
[3.28.0]: https://github.com/alexandregme/zljs/compare/v3.27.0...v3.28.0
[3.27.0]: https://github.com/alexandregme/zljs/compare/v3.26.2...v3.27.0
[3.26.2]: https://github.com/alexandregme/zljs/compare/v3.26.1...v3.26.2
[3.26.1]: https://github.com/alexandregme/zljs/compare/v3.26.0...v3.26.1
[3.26.0]: https://github.com/alexandregme/zljs/compare/v3.25.0...v3.26.0
[3.25.0]: https://github.com/alexandregme/zljs/compare/v3.24.1...v3.25.0
[3.24.1]: https://github.com/alexandregme/zljs/compare/v3.24.0...v3.24.1
[3.24.0]: https://github.com/alexandregme/zljs/compare/v3.23.2...v3.24.0
[3.23.2]: https://github.com/alexandregme/zljs/compare/v3.23.1...v3.23.2
[3.23.1]: https://github.com/alexandregme/zljs/compare/v3.23.0...v3.23.1
[3.23.0]: https://github.com/alexandregme/zljs/compare/v3.22.0...v3.23.0
[3.22.0]: https://github.com/alexandregme/zljs/compare/v3.21.0...v3.22.0
[3.21.0]: https://github.com/alexandregme/zljs/compare/v3.20.0...v3.21.0
[3.20.0]: https://github.com/alexandregme/zljs/compare/v3.19.0...v3.20.0
[3.19.0]: https://github.com/alexandregme/zljs/compare/v3.18.0...v3.19.0
[3.18.0]: https://github.com/alexandregme/zljs/compare/v3.17.0...v3.18.0
[3.17.0]: https://github.com/alexandregme/zljs/compare/v3.16.0...v3.17.0
[3.16.0]: https://github.com/alexandregme/zljs/compare/v3.15.0...v3.16.0
[3.15.0]: https://github.com/alexandregme/zljs/compare/v3.14.0...v3.15.0
[3.14.0]: https://github.com/alexandregme/zljs/compare/v3.13.1...v3.14.0
[3.13.1]: https://github.com/alexandregme/zljs/compare/v3.13.0...v3.13.1
[3.13.0]: https://github.com/alexandregme/zljs/compare/v3.11.0...v3.13.0
[3.11.0]: https://github.com/alexandregme/zljs/compare/v3.10.0...v3.11.0
[3.10.0]: https://github.com/alexandregme/zljs/compare/v3.9.0...v3.10.0
[3.9.0]: https://github.com/alexandregme/zljs/compare/v3.8.0...v3.9.0
[3.8.0]: https://github.com/alexandregme/zljs/compare/v3.7.0...v3.8.0
[3.7.0]: https://github.com/alexandregme/zljs/compare/v3.6.0...v3.7.0
[3.6.0]: https://github.com/alexandregme/zljs/compare/v3.5.0...v3.6.0
[3.5.0]: https://github.com/alexandregme/zljs/compare/v3.3.0...v3.5.0
[3.3.0]: https://github.com/alexandregme/zljs/compare/v3.2.0...v3.3.0
[3.2.0]: https://github.com/alexandregme/zljs/compare/v3.1.0...v3.2.0
[3.1.0]: https://github.com/alexandregme/zljs/compare/v3.0.0...v3.1.0
[3.0.0]: https://github.com/alexandregme/zljs/compare/v2.3.0...v3.0.0
[2.3.0]: https://github.com/alexandregme/zljs/compare/v2.2.0...v2.3.0
[2.2.0]: https://github.com/alexandregme/zljs/compare/v2.1.2...v2.2.0
[2.1.2]: https://github.com/alexandregme/zljs/compare/v2.1.0...v2.1.2
[2.1.0]: https://github.com/alexandregme/zljs/compare/v2.0.1...v2.1.0
[2.0.1]: https://github.com/alexandregme/zljs/compare/v2.0.0...v2.0.1
[2.0.0]: https://github.com/alexandregme/zljs/compare/v1.19.1...v2.0.0
[1.19.1]: https://github.com/alexandregme/zljs/compare/v1.19.0...v1.19.1
[1.19.0]: https://github.com/alexandregme/zljs/compare/v1.18.1...v1.19.0
[1.18.1]: https://github.com/alexandregme/zljs/compare/v1.18.0...v1.18.1
[1.18.0]: https://github.com/alexandregme/zljs/compare/v1.17.0...v1.18.0
[1.17.0]: https://github.com/alexandregme/zljs/compare/v1.16.0...v1.17.0
[1.16.0]: https://github.com/alexandregme/zljs/compare/v1.15.0...v1.16.0
[1.15.0]: https://github.com/alexandregme/zljs/compare/v1.14.0...v1.15.0
[1.14.0]: https://github.com/alexandregme/zljs/compare/v1.13.0...v1.14.0
[1.13.0]: https://github.com/alexandregme/zljs/compare/v1.12.0...v1.13.0
[1.12.0]: https://github.com/alexandregme/zljs/compare/v1.11.0...v1.12.0
[1.11.0]: https://github.com/alexandregme/zljs/compare/v1.10.0...v1.11.0
[1.10.0]: https://github.com/alexandregme/zljs/compare/v1.9.0...v1.10.0
[1.9.0]: https://github.com/alexandregme/zljs/compare/v1.8.0...v1.9.0
[1.8.0]: https://github.com/alexandregme/zljs/compare/v1.7.0...v1.8.0
