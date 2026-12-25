# Writer UI design system

Use Storybook to review each control in context. Set the theme in the toolbar and use the accessibility panel when changing a component. Writer keeps its own [screen layouts and product conventions](https://github.com/DopaMindLabs/writer/blob/a08131068d98c905fa36fb0503d3548909078479/docs/design-system.md).

## Foundations

[Token values](../styles/tokens.css) and [Tailwind mappings](../styles/theme.css) are shared by the standalone build and Writer. The compiled `/styles.css` entry includes both. Tailwind 4 hosts can [import `/tailwind.css`](../README.md#use-with-tailwind-css-4) to generate their own utilities. Use `/tokens.css` alone for access to the variables without component utilities.

| Role | Guidance |
| --- | --- |
| Surfaces and text | Use `paper` and `paper-2` for surfaces, `ink` for primary copy and `ink-2` for secondary text. Reserve lighter tones for low-emphasis details. |
| Structure | Use square corners and one-pixel `rule` or `rule-s` dividers. Reserve overlay shadows and scrims for floating surfaces. |
| Feedback | Pair each of `success`, `info`, `warning` and `danger` with its background, a label and a meaningful symbol. Each role has three steps: text, `-base` for icons and borders, and `-bg` for the tint. The error status uses the danger palette. |
| Content | Reserve `hl-*` for annotations and `presence-*` for collaborator indicators. |
| Type | Geist for controls and captions, Source Serif 4 for prose and editorial headings, Geist Mono for code and file names only. The host can load those fonts or use the system fallbacks. |
| Captions | Labels, dates, counts and shortcuts are Geist 12 px in `ink-3`, in sentence case, with no added letter-spacing. |

Set `data-theme` on the document element so menus, dialogs and tooltips mounted outside the app root inherit the selected palette. The default is `light`. The other values are `dark`, `hc-light` and `hc-dark`. Applications own theme selection and persistence. To customise a palette, override the semantic variables on the same element after loading the stylesheet. The component utilities use CSS layers and omit a page-wide reset. The controls assume the host has one: load Tailwind's `preflight.css`, as Writer and this Storybook do, or an equivalent that clears list, button and fieldset styles and sets a line height of 1.5.

## Controls and keyboard behaviour

- Use a primary button for the main action. Choose a secondary or ghost button for supporting actions. Give every icon-only button an accessible name. Keep a visible focus indicator and check disabled states.
- Pair every field with a label. Use a fieldset and legend for related choices. Provide a visible error message and connect it to the field.
- Give dialogs a title and description. Put focus on the first useful control, support Escape to dismiss, and return focus to the trigger. Keep the trigger mounted until focus returns.
- Use menus for actions and popovers for small panels. Test arrow keys and dismissal. Tooltip content supplements the control's accessible name.
- Respect the system motion preference. The host can explicitly set `data-motion="reduced"` or `data-motion="full"` on the document element. Check reduced motion and keyboard operation under each theme.

## Host inputs

The application supplies translated labels, navigation destinations and any domain data. Keep application stores, persistence and device configuration in the host.

- `QrCode` requires `value`, `label` and an `encode` function. The `QrEncoder` contract accepts the text and an object containing `ecc`, and returns SVG `viewBox` and `path` strings. Provide `unencodableLabel` for values beyond the encoder's limits.
- `QrScanInput` accepts a `scanner` implementing [QrScanner](../src/QrScanInput/QrScanner.ts), `onScan` and labels. The host supplies the decoder and any WASM assets.
- `LanguagePicker` receives the host's available languages and selection handler. The host applies and stores the preference.
- `SplitPanes` accepts a percentage and reports changes to the host. Pass headers, pane contents and an optional `InspectorRail` as slots. The host chooses how to store the divider position and active section.
- `PageControls`, `StepNavigation` and `PageThumbnail` use one-based page numbers. `Pagination` accepts a zero-based list index. Pass labels in the current locale. Use `ZoomControls` with a scale of 1 for 100%.
- `SidebarInput` and `InlineRenameField` take a draft value and report edits. The host handles validation, keyboard commands and saving. The rename field connects the error to the input.
- Render `QuickLink` and `PopoverMenuItem` inside a popover, and `SheetMenuLink` inside a dialog. Each closes its parent when activated.

## App icons

The [app artwork](../app-icons/) includes three SVG variants for each LIpsum app. Use the standard icon on the web and the maskable and monochrome versions for launchers that request them.

| App | Mark | Standard | Extra margin (Android) | One colour (Android) |
|---|---|---|---|---|
| LIpsum Writer | L | `writer/icon.svg` | `writer/icon-maskable.svg` | `writer/icon-monochrome.svg` |
| LIpsum Notebook | L + notebook | `notebook/icon.svg` | `notebook/icon-maskable.svg` | `notebook/icon-monochrome.svg` |
| LIpsum Paper | L + brush | `paper/icon.svg` | `paper/icon-maskable.svg` | `paper/icon-monochrome.svg` |
| LIpsum PDF | L + page | `pdf/icon.svg` | `pdf/icon-maskable.svg` | `pdf/icon-monochrome.svg` |

- **The L:** Source Serif 4, upright, never italic, regular (400). The same L, at the same size, in every app. Writer is the L alone.
- **Symbol:** in the gap above the foot, level with the top of the L and never touching it. A few details only: a notebook with three rings, a brush, a page with a fold and two lines. The PDF page is as wide as the notebook page without its binding, with the same height and right edge.
- **Line:** 17 px on the 512 px master, no fill. Sharp corners and square line ends, never rounded.
- **Outlined:** the L is a shape in the SVG, so no font is needed.
- **Height:** the L is 73% of the square.
- **Position:** Writer is centred. In the other three the L moves left to make room, to the same spot each time.
- **Shape:** a plain white square, no rounding or border in the file. The device rounds it.
- **Colour:** `#111111` on `#ffffff`. No red for PDF: colour is kept for status.
- **Size:** the L reads at 16 px. Use 32 px or bigger where the symbol has to tell apps apart.
