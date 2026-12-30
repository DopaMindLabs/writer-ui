# Writer UI design system

Use Storybook to review each control in context. Set the theme in the toolbar and use the accessibility panel when changing a component. Writer keeps its own [screen layouts and product conventions](https://github.com/DopaMindLabs/writer/blob/a08131068d98c905fa36fb0503d3548909078479/docs/design-system.md).

## Foundations

The [Sass entry](../README.md#use-with-scss) and compiled `/styles.css` entry both include tokens and component utilities. Tailwind 4 hosts can [import `/tailwind.css`](../README.md#use-with-tailwind-css-4) to generate their own utilities. Use `/tokens.css` alone for access to the variables without component utilities.

## Variable fonts

Import `@dopamindlabs/writer-ui/fonts.css` once in the app stylesheet or entry point. Storybook uses the same file. It supplies upright and italic faces for Geist and Geist Mono (100–900) and Source Serif 4 (200–900). The family names stay the same at every weight.

The [font build](../scripts/build-fonts.mjs) copies Fontsource’s WOFF2 subsets and their licences into the package. Keep the files on the same origin as the app and include them in offline caches. Use **Foundations → TextAndRules → Variable Weights** to compare weights and italics.

## Theming controls

Load one stylesheet entry. Set `data-theme` on the document element and override the shared variables after the import. This also covers menus and dialogs that render outside the app root. To try the same changes on a single panel, set the variables on that panel. Storybook’s **Foundations → Theming → Host Overrides** lets you adjust the type, spacing and action colour together.

With Sass, `@include ui.controls((control-md: 2.5rem))` generates `--writer-control-md: 2.5rem` in the current selector. The mixin checks token names against the same maps that define the defaults. With plain CSS, set the variables directly.

```css
:root {
  --writer-font-sans: system-ui, sans-serif;
  --writer-text-control: 15px;
  --writer-control-md: 2.5rem;
  --writer-field-padding-y: 0.5rem;
  --writer-menu-padding-x: 1.25rem;
  --writer-action-bg: var(--info);
  --writer-action-ink: var(--paper);
  --writer-action-hover: var(--ink);
}
```

| To change | Edit |
| --- | --- |
| Fonts, type scale, control heights and spacing | [src/_controls.scss](../src/_controls.scss) defines the `--writer-*` defaults. |
| Confirmation and panel widths | Override `--writer-confirm-width`, `--writer-inspector-width` and `--writer-reader-width`. |
| Icon buttons that are on | The icon turns `ink` with no fill. Set `data-icons-on="filled"` beside `data-theme` for the Filled variant, which fills all of them. High contrast is always filled. To change the colours, override `--writer-icon-on-bg` and `--writer-icon-on-ink`. |
| Primary buttons, selected chips and switches | Set `--writer-action-bg` and `--writer-action-ink` together. Check the contrast of both colours in every theme. The preview controls use the same pair. |
| Field states and menu highlights | Override `--writer-field-focus`, `--writer-field-error`, `--writer-menu-highlight` and `--writer-menu-highlight-ink`. Menu icons, ticks and shortcuts inherit the highlighted foreground. High-contrast menus also show an inset outline. |
| Shared layout or interaction states | Edit the named rules in [styles/components.scss](../styles/components.scss). For example, `.writer-field-line` styles both standalone inputs and wrappers with icons. The `components` layer lets a caller override a default with a utility in `className`. |
| Typography roles | Use `@include text-style(name) { … }` in [styles/theme.scss](../styles/theme.scss) to define a `text-name` utility. Run `npm run build:palettes` to refresh the theme and generate the list used by [cn](../src/utils/cn.ts). |

Keep state in React and style it with the existing attributes, such as `aria-pressed`, `aria-invalid` and Radix’s `data-highlighted`. Keep shared recipes in the component folder when a prop chooses between classes. Use the same class for a control and its preview.

## Colour palettes

Edit [src/palettes.scss](../src/palettes.scss) to change a colour. The [TypeScript API](../src/palettes.ts) reads the same Sass maps. Each key defines a CSS variable and a Tailwind colour. For example, `danger-bg` supplies both `var(--danger-bg)` and `bg-danger-bg`. Add a new key to `$light` and supply it in every other palette. TypeScript checks that the themes agree. Keep the fixed settings samples in `$accent-swatches` and `$theme-swatches` separate from selectable document themes.

[styles/tokens.scss](../styles/tokens.scss) includes the palettes and control defaults. [styles/theme.scss](../styles/theme.scss) maps the same palettes to Tailwind colours. During a Storybook session, run `npm run build:palettes` after changing the palettes or typography roles to refresh the generated TypeScript. Check **Foundations → Colours** and use the theme toolbar to review controls.

Import [the Sass module](../README.md#colour-palettes) with `@use`. Use `ui.token(ink)` for a live colour and `map.get(ui.$palettes, light, ink)` with `@use 'sass:map'` for a fixed preview. Include `@include ui.themes;` once only when the host needs colour variables without the other styles. With Dart Sass’s Node package importer, the module URL is `pkg:@dopamindlabs/writer-ui/palettes.scss`.

The `/palettes` entry exports `palettes`, `themeNames` and the types `ThemeName`, `ColourToken` and `Palette`. These values describe the built-in themes. For live host overrides use CSS variables or read them with `getComputedStyle`.

| Role | Guidance |
| --- | --- |
| Surfaces and text | Use `paper` and `paper-2` for surfaces, `ink` for primary copy, `ink-2` for secondary text and `ink-3` for captions. Use `ink-4` only for disabled controls and placeholders. |
| Structure | Use square corners and one-pixel `rule` or `rule-s` lines. The coloured edge of a banner is the one 3 px line. Tooltips, menus, popovers, dialogs and floating toolbars have a `rule` border and no shadow. Drawers and phone sheets have a scrim and a shadow. |
| Feedback | Pair each of `success`, `info`, `warning` and `danger` with its background, a label and a meaningful symbol. On the page, use the plain name for words and `-base` for icons, field lines and a banner's edge. For a coloured box, use `-bg` with `-bg-ink` for its words and `-bg-icon` for its icon. Never put `ink-*` or the plain name on a coloured box, because the box is dark in some themes. Both high-contrast themes require 7:1 for status text and icons against their respective surfaces. The error status uses the danger palette. See **Foundations → Colours** in Storybook. |
| Content | Reserve `hl-*` for annotations and `presence-*` for collaborator indicators. Words on a highlight are dark in every theme. |
| Type | Geist for controls and captions, Source Serif 4 for prose and editorial headings, Geist Mono for code and file names only. The stylesheet sets Geist once on the page. The host can load those fonts or use the system fallbacks. |
| Weights | Use 400 for titles, text and anything not chosen. Use 500 for buttons, the chosen row or tab, and field and setting names. Use no other weight. |
| Text styles | Use one named style in place of a font, size and spacing: `text-caption`, `text-control` and `text-field` for Geist at 12, 13 and 14 px; `text-body`, `text-notice`, `text-prose`, `text-note` and `text-quote` for serif text; `text-card-title`, `text-heading`, `text-title`, `text-section-title`, `text-page-title` and `text-display` for headings; `text-code` for code. The [theme build](#theming-controls) registers these names automatically. |
| Captions | Labels, dates, counts and shortcuts are Geist 12 px in `ink-3`, in sentence case, with no added letter-spacing. |

Set `data-theme` on the document element so menus, dialogs and tooltips mounted outside the app root inherit the selected palette. The default is `light`. The other values are `dark`, `hc-light` and `hc-dark`. Applications own theme selection and persistence. To customise a palette, override the semantic variables on the same element after loading the stylesheet. The component utilities use CSS layers and omit a page-wide reset. The controls assume the host has one: load Tailwind's `preflight.css`, as Writer and this Storybook do, or an equivalent that clears list, button and fieldset styles and sets a line height of 1.5.

## Controls and keyboard behaviour

- Use `Button` or `IconButton` for standard actions. Build custom actions such as chips, switches and clickable cards on `ButtonBase`. It owns the native button, keyboard focus and the default `type="button"`. Set `type="submit"` for form submission.
- Use `disabled` to skip a control in the tab order. Use `aria-disabled` to keep it focusable so users can discover an unavailable action. Both block activation. Use `asChild` to keep a link's navigation semantics when it takes button or menu styling.
- Use `TextField` for text entry. Use the bare variant when the surrounding row draws the field line. Use `Label` for field labels and its secondary variant for lighter labels beside controls.
- `Input`, `TextField`, `TextArea`, `SearchField` and `Select` accept `onValueChange` for the string value and `onChange` for the native React event. Clearing a search updates both handlers once, reports an empty string and returns focus to the field. Use `onClear` for any additional work.
- Inside the library, [InputBase](../src/elements/InputBase.tsx) renders every native input. Checkboxes and radio buttons keep their checked state and file pickers use `FileInput` to support selecting the same file again. Use [Anchor](../src/elements/Anchor.tsx) for plain links, `Link` for routing and `BlobImage` for images backed by object URLs.
- `NativeSelect` accepts options, reports the selected value via `onValueChange` and keeps the browser's picker. Use the edit or compact variant. For a repeatable command, pass a placeholder and control the value with an empty string.
- `FileInputTrigger` opens the picker from a custom control. Pass the selected files to the app through `onPick`. Give the input an `aria-label` to make it available to assistive technology alongside the trigger.

- Use a primary button for the main action. Choose a secondary or ghost button for supporting actions. Give every icon-only button an accessible name. Keep a visible focus indicator and check disabled states. Actions revealed on hover must also appear on keyboard focus and remain visible on touch devices.
- Leave a one-pixel gap in the theme’s `paper` colour between a filled button and its keyboard focus ring. The gap stays the same when `data-focus="enhanced"` thickens the ring. Check both settings in **Forms → Button → Keyboard Focus**.
- Text fields and selects have a line underneath. A framed text area has a full border. Both keep the error colour during keyboard focus, with a separate outline to show focus.
- Pair every field with a label. Use `LabelledField` for a caption above the field and `FormRow` for a settings page. Use a fieldset and legend for related choices. Provide a visible error message and connect it to the field. `FormRow` connects its label, hint and error to a single child that forwards `id` and ARIA props. With multiple children, supply `htmlFor` and matching field IDs and link descriptions explicitly.
- Give dialogs a title and description. Put focus on the first useful control, support Escape to dismiss, and return focus to the trigger. Keep the trigger mounted until focus returns. `ConfirmDialog` initially focuses Cancel for destructive actions and the confirm button for other actions. Controlled confirmations and lightboxes restore focus to the element that opened them.
- Use `Slider` for a value judged by eye and `ChipGroup` for three or four clear steps. Choose the `wedge` track for size, `centre` for adjustments around a midpoint and `opacity` for transparency. The thumb and default label follow the nearest valid step. Pass `valueLabel` to include a unit.
- `Toast` is an `InlineBanner` with a fixed width. Put it in `NoticeDock` when it must be seen from any screen. The dock sits top right on tablet and desktop, and across the full width above the bottom tabs on phones. Set `--notice-top` or `--notice-bottom` when the app's bars have a different height.
- Use `SheetContent` inside `Dialog` for a drawer from the side or a sheet from the bottom edge. Use `Panel` for a title, close button and optional footer. To choose a focus target, call `preventDefault()` in `onOpenAutoFocus` or `onCloseAutoFocus` and focus the target. Otherwise the sheet returns focus to its opener on close.
- Use menus for actions and popovers for small panels. When a modal dropdown hides the surrounding page, keep its trigger out of the tab order while open. Test arrow keys and dismissal. Tooltip content supplements the control's accessible name.
- Pass `active` only to toggle actions in a `FormattingToolbar`. Use Tab to enter or leave, the horizontal arrow keys to move, Home and End to jump and Enter or Space to activate. Set `dir="rtl"` for right-to-left navigation.
- Use `writer-transition` for colour changes and `writer-animated` alongside overlay animation classes. They follow `--motion-duration` without changing unrelated host animations.
- Respect the system motion preference. The host can explicitly set `data-motion="reduced"` or `data-motion="full"` on the document element. Check reduced motion and keyboard operation under each theme.

## Host inputs

The application supplies translated labels, navigation destinations and any domain data. Every label is a prop, including accessible names. [hardCodedText.test.ts](../src/components/hardCodedText.test.ts) checks that components contain no text of their own. Keep application stores, persistence and device configuration in the host.

- `QrCode` requires `value`, `label` and an `encode` function. The `QrEncoder` contract accepts the text and an object containing `ecc`, and returns SVG `viewBox` and `path` strings. Provide `unencodableLabel` for values beyond the encoder's limits.
- `QrScanInput` accepts a `scanner` implementing [QrScanner](../src/components/QrScanInput/QrScanner.ts), `onScan` and labels. The host supplies the decoder and any WASM assets.
- `LanguagePicker` receives the host's available languages and selection handler. The host applies and stores the preference.
- `SplitPanes` accepts a percentage and reports changes to the host. Pass headers, pane contents and an optional `InspectorRail` as slots. The host chooses how to store the divider position and active section.
- `SidebarRow` is one destination. Pass `asChild` with an empty `Link` to navigate. `SidebarGroup` opens to show its rows and goes one level deep. In both, `actions` replace the count on hover and focus, and always show on touch screens.
- Set `locale` on `SidebarGroup` and `SidebarCount` when the selected language differs from the browser default. Use `marked` on `SidebarCount` for a trailing circle. The component aligns empty and populated counts across rows.
- `ReaderRail` accepts labelled destinations and optional counts. Selecting the active panel closes it and reports `null`. The app can supply page markers as an overlay while the rail is closed.
- `PageControls`, `StepNavigation` and `PageThumbnail` use one-based page numbers. `Pagination` accepts a zero-based list index. Pass labels in the current locale. Use `ZoomControls` with a scale of 1 for 100%.
- `SidebarInput` and `InlineRenameField` take a draft value and report edits. The host handles validation, keyboard commands and saving. The rename field connects the error to the input.
- Render `QuickLink` and `PopoverMenuItem` inside a popover, and `SheetMenuLink` inside a dialog. Each closes its parent when activated.

## Interface icons

Pass an icon component to `IconButton`, `MenuItem`, `FormattingToolbar`, `TabLink`, `MobileTabBar`, `ChipGroup`, `SidebarRow` or `QuickLink`. Import it alongside the control from `@dopamindlabs/writer-ui`. For example, `<IconButton icon={SearchIcon} label="Search" />` gives the button an accessible name and keeps the drawing decorative. Use `Icon` with an `aria-label` when a standalone icon carries meaning.

Share `{ id, label, icon }` items, the active ID and the selection handler between `InspectorRail` and `InspectorPanel`. IDs identify the section. Its icon can change independently. `ReaderRail` accepts the same items with optional counts.

Select Lucide artwork in [the library wrapper](../src/libs/icons.ts) and give it a static public name ending in `Icon` in [the icon exports](../src/elements/icons/index.ts). Both the package root and `@dopamindlabs/writer-ui/icons` expose this name. The latter also exports the original name, so you can import `RestoreIcon` or `RotateCcw` from it. Keep the selection of drawings for a feature with its own tools or tabs. Avoid a global dictionary that forces every drawing into the bundle.

For a custom drawing, follow [StrokeSample](../src/elements/icons/StrokeSample.tsx). Export the component by its original name in [the catalogue](../src/elements/icons/catalogue.ts) and with the `Icon` suffix in the icon exports. Use a 24 × 24 grid and inherit colour, size and stroke width from the control. Check it in Storybook under **Foundations → InterfaceIcons → Every Icon** and run `npm run test:package` to verify the exports.

## App icons

Choose a mark from the [web artwork](../src/icons/web/). All marks are available to every app. Use the standard SVG in browsers and the maskable or monochrome variant when a launcher requests it.

| Mark | Standard | Maskable | Monochrome |
| --- | --- | --- | --- |
| Monogram | `monogram-icon.svg` | `monogram-icon-maskable.svg` | `monogram-icon-monochrome.svg` |
| Journal | `journal-icon.svg` | `journal-icon-maskable.svg` | `journal-icon-monochrome.svg` |
| Pencil | `pencil-icon.svg` | `pencil-icon-maskable.svg` | `pencil-icon-monochrome.svg` |
| Page | `page-icon.svg` | `page-icon-maskable.svg` | `page-icon-monochrome.svg` |

The web folder also contains the monogram favicon, plus Apple touch icons and PWA images for the monogram and pencil. The [desktop catalogue](../src/icons/desktop/) includes PNG and ICNS files for the monogram, pencil and page, plus ICO for the pencil and page. The pencil also has [Android resources](../src/icons/android/) and a [1024 px iOS icon](../src/icons/ios/pencil-1024.png).

- **The L** uses Source Serif 4 upright regular (400) at the same size in all four marks.
- **The symbol** sits above the foot, level with the top of the L and never touching it. Use a notebook with three rings, a pencil, or a folded page with two lines. The folded page has the same width, height and right edge as the notebook page without its binding.
- **Line:** 17 px on the 512 px master, no fill. Sharp corners and square line ends, never rounded.
- **Outlined:** the L is a shape in the SVG, so no font is needed.
- **Height:** the L is 73% of the square.
- **Position:** The monogram is centred. In the other three the L moves left to make room, to the same spot each time.
- **Shape:** a plain white square, no rounding or border in the file. The device rounds it.
- **Colour:** `#111111` on `#ffffff`. Reserve colour for status.
- **Size:** the L reads at 16 px. Use 32 px or bigger where the symbol has to distinguish the marks.

## Drawing controls

Import glyphs from `@dopamindlabs/writer-ui/icons` and `IconButton` from
`@dopamindlabs/writer-ui/IconButton`. Use `variant="tool"` for a toolbar with a
filled selection. Supply `active` for toggles and omit it for commands.
The host can set `--hit` and `--glyph` to enlarge buttons and icons together.
Use `StrokeSample` inside a labelled control to preview a line weight.

Use `Swatch` for named colour choices. When a selected swatch has keyboard
focus, keep a one-pixel gap between the selection and focus rings, including
with `data-focus="enhanced"`.

Use `SwitchRow` when the entire labelled setting toggles. The row height
follows `--control` when set.
