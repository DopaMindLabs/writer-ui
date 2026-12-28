# Writer UI

`@dopamindlabs/writer-ui` provides React 19 controls, design tokens and themes for Writer and related apps. Read the [design system](docs/design-system.md) for visual and accessibility conventions. The [export map](package.json) lists the public entry points.

## Install from GitHub

Writer UI is in alpha. Keep `develop` unversioned. Reserve package versions, Git tags and GitHub releases for releases from `main`.

Use Node 24, npm and Git. Replace `<commit>` with a full commit hash from `develop`. Commit the updated manifest and lockfile in your app.

```sh
npm install --package-lock-only 'git+https://github.com/DopaMindLabs/writer-ui.git#<commit>'
npm ci
```

npm builds the JavaScript, type declarations and CSS during installation. Keep lifecycle scripts enabled. The package is marked private to prevent accidental publication to the npm registry.

When updating the pin, run `npm ci` after refreshing the lockfile to clear any files left over from the previous commit.

## Use the library

Load the styles once through the application entry below or [your SCSS entry](#use-with-scss). Both set Geist for the whole page and support [theme overrides](docs/design-system.md#theming-controls).

```tsx
import '@dopamindlabs/writer-ui/styles.css';
import { Button } from '@dopamindlabs/writer-ui/Button';
import {
  Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger,
} from '@dopamindlabs/writer-ui/Dialog';

export function Details() {
  return (
    <Dialog>
      <DialogTrigger asChild><Button>Details</Button></DialogTrigger>
      <DialogContent closeLabel="Close">
        <DialogTitle>Project details</DialogTitle>
        <DialogDescription>Review the current project.</DialogDescription>
      </DialogContent>
    </Dialog>
  );
}
```

The root entry exports common controls and hooks. Import drag and drop and recipes through their respective subpaths. Use `TooltipProvider` from the `/Tooltip` entry for tooltips.

For routing, install the optional React Router DOM 7 peer and provide a router. Import `Link`, `TabLink`, `FocusLink`, `MobileTabBar`, `QuickLink`, `SheetMenuLink` and `PopoverMenuItem` individually, for example from `@dopamindlabs/writer-ui/TabLink`. The root entry works without a router.

## Use with SCSS

With Vite, load and theme the components in your main SCSS file. The module includes the compiled styles, so you can skip the separate CSS import.

```scss
@use '@dopamindlabs/writer-ui' as ui;

:root {
  @include ui.controls((
    control-md: 2.5rem,
    text-control: 15px,
    action-bg: ui.token(info),
    action-ink: ui.token(paper),
    action-hover: ui.token(ink),
  ));
}
```

With Dart Sass’s Node package importer, use `@use 'pkg:@dopamindlabs/writer-ui' as ui`. The longer `@dopamindlabs/writer-ui/styles.scss` import loads the same module. JavaScript and TypeScript imports from the package root still load the React library.

The `controls` mixin accepts [control names](src/_controls.scss) without the `--writer-` prefix. It checks each name at build time and emits just the overrides. The colours still follow `data-theme` at runtime. Use a selector such as `.editor` to scope changes to a panel. Use `:root` for menus and dialogs rendered outside that panel.

## Colour palettes

[The Sass palettes](src/palettes.scss) define the colours for `light`, `dark`, `hc-light` and `hc-dark`. Set `data-theme` on the document element. Use CSS variables such as `var(--paper)` and `var(--ink)` in controls so they follow theme changes and host overrides.

For SCSS, use the public module with Vite. Its `token` function checks the name at compile time and returns a CSS variable. The module emits no CSS until you include the `themes` mixin. Skip the mixin if you already load Writer UI styles, tokens or Tailwind.

```scss
@use '@dopamindlabs/writer-ui/palettes.scss' as ui;

.page {
  background: ui.token(paper);
  color: ui.token(ink);
}
```

For a canvas, export or other consumer that needs the built-in values, use the standalone entry.

```ts
import { palettes, type ThemeName } from '@dopamindlabs/writer-ui/palettes';

function setPen(context: CanvasRenderingContext2D, theme: ThemeName) {
  context.strokeStyle = palettes[theme].ink;
}
```

Compare the palettes in Storybook under **Foundations → Colours**. See [the design guide](docs/design-system.md#colour-palettes) for how to add or change a colour.

## Icons

[src/icons/lucide.ts](src/icons/lucide.ts) lists the Lucide icons used by Writer, Paper, PDF and Writer UI. [src/icons/index.ts](src/icons/index.ts) exports that list and custom icons such as [StrokeSample](src/icons/StrokeSample.tsx) through `@dopamindlabs/writer-ui/icons`.

The `Icon` renderer and launcher artwork live in [src/icons](src/icons/). Keep controls that use icons, such as `IconButton` and `StatusGlyph`, in [src/components](src/components/). The build copies the platform folders to `icons/` for tools that read files directly from the installed package. Edit the artwork under `src/icons/`.

Pass an action name, a translated label and a callback. Writer UI chooses the artwork, styles the control and handles keyboard activation. The same names work across apps.

```tsx
import { IconButton, MenuItem } from '@dopamindlabs/writer-ui';

export function Actions({ onSearch, onSettings }: { onSearch: () => void, onSettings: () => void }) {
  return (
    <>
      <IconButton icon="search" label="Search" onClick={onSearch} />
      <MenuItem icon="settings" label="Settings" onClick={onSettings} />
    </>
  );
}
```

See [the full set of action names](src/icons/iconNames.ts) and [the design guide](docs/design-system.md#interface-icons). Lucide and custom SVGs live in Writer UI. For an icon without an action name, pass a component from `@dopamindlabs/writer-ui/icons`.

[Launcher artwork](docs/design-system.md#app-icons) is grouped by platform. Any app can use the monogram, journal, pencil or page mark. For example, use `@dopamindlabs/writer-ui/icons/web/pencil-icon.svg` for the pencil and `@dopamindlabs/writer-ui/icons/desktop/monogram.icns` for the desktop monogram.

For the page mark, use `@dopamindlabs/writer-ui/icons/web/page-icon.svg` and the matching `page-32x32.png`, `page-128x128.png`, `page-128x128@2x.png`, `page.png`, `page.icns` and `page.ico` in `icons/desktop/`.

Native builds can use the pencil artwork under `@dopamindlabs/writer-ui/icons/android` and `@dopamindlabs/writer-ui/icons/ios/pencil-1024.png`.

## Use with Tailwind CSS 4

If your app already builds its own Tailwind stylesheet, use the following imports in place of the compiled stylesheet. The second import includes the tokens and theme and tells Tailwind where to find the component classes. Writer also loads `tailwindcss-animate` through its Tailwind configuration.

```css
@import 'tailwindcss';
@import '@dopamindlabs/writer-ui/tailwind.css';
```

Use `cn` from `@dopamindlabs/writer-ui/cn` when combining classes. It keeps named text styles alongside colours, for example `cn('text-caption', 'text-ink-3')`. If your app configures its own `tailwind-merge`, the same entry exports `TEXT_STYLES` for registering the style names.

For custom styles that need only the CSS variables, import `@dopamindlabs/writer-ui/tokens.css`.

## Develop the library

Run these commands from a checkout of this repository.

```sh
npm ci
npm run storybook
```

Edit [component styles and typography](styles/) and [control defaults](src/_controls.scss) in SCSS. The build runs Sass before Tailwind and writes the generated stylesheets to `dist/`. Storybook reads the SCSS directly.

Storybook serves the component catalogue on port 6006. Run `npm run check` to build and test the public package, lint, type-check, run the component tests and build Storybook. Run `npm run build` to refresh `dist/`.

Start a behaviour change with a failing test. Describe the starting state, the user’s action and the result they should see. Make the test pass, then refactor. Use Storybook to check layout, colours and focus states across themes. After an intended markup change, run `npx vitest run --update` and review the snapshot diff before committing it.

### Where code belongs

| Folder | Responsibility | Example |
| --- | --- | --- |
| [src/elements](src/elements/) | Own native controls and shared browser behaviour. | `InputBase` renders the input used by text fields, checkboxes, radio buttons and file pickers. |
| [src/radix](src/radix/) | Expose the unstyled controls we use from Radix. | `RadixDialog.Content` manages focus and dismissal. |
| [src/components](src/components/) | Combine elements and Radix controls with Writer styles and interactions. | `SearchField` combines a text field, a search icon and a clear button. |
| [src/icons](src/icons/) | Keep the Lucide list, custom artwork and icon names together. | Add shared Lucide icons to `lucide.ts`. |
| [src/lib](src/lib/) | Share utilities and integrations that render no UI. | `cn` merges classes and `formatChord` formats keyboard shortcuts. |

A **primitive** is a low-level building block. For example, Radix handles keyboard focus in a dialog. Writer’s `DialogContent` adds the theme, overlay and labelled close button. Import the Radix parts with `import * as RadixDialog from '@/radix/Dialog.js'`. The existing `@dopamindlabs/writer-ui/Dialog.primitives` entry remains available to apps that need the unstyled parts.

Use the shared element that owns a control’s behaviour. Keep ordinary layout tags such as `div` and `span` beside the content they organise. Elements and Radix modules stay independent of Writer components.

Keep tests, snapshots and stories beside the code they cover. Name each file after its export. Group related parts in a folder with an `index.ts`, such as `Tooltip/`. Keep shared hooks in [src/hooks](src/hooks/) and component-specific helpers with their component.

Use `@/` for imports across folders in TypeScript and Sass, such as `@/icons/Icon.js` and `@use '@/palettes'`. Keep sibling imports relative. The `@/` alias points to `src/` and `@/styles/` points to the top-level `styles/` folder. Vitest and the Sass build read the mappings from `tsconfig.json`. Keep the Vite aliases in `.storybook/main.ts` in sync.

The build rewrites TypeScript aliases to relative ESM paths. It copies the public Sass modules from `src/` into `dist/` alongside the compiled CSS. Use sibling imports inside those modules so consuming apps need no alias configuration.

Keep the `.js` extension on module paths. Give each public subpath a `types` and a `default` entry in `package.json`. Name the subpath after its file or folder, such as `./Tooltip`. Add shared exports to `src/index.ts` where appropriate. Keep optional dependencies outside that root entry.

## Host Storybook on Vercel

Import `DopaMindLabs/writer-ui` as a Vercel project. Keep the repository root as the project root and use Node.js 24. Use `develop` as the production branch to publish the latest merged components and get a preview for each pull request.

[vercel.json](vercel.json) selects the Storybook preset, runs `npm ci` and `npm run build-storybook`, and serves `storybook-static/` at `/`. Keep npm lifecycle scripts enabled to build the library during installation. Storybook uses its own `iframe.html` and `index.json` files, so leave those paths free of redirects.

## Origin and licence

Extracted from [DopaMindLabs/writer at a081310](https://github.com/DopaMindLabs/writer/tree/a08131068d98c905fa36fb0503d3548909078479/packages/writer-ui). See [LICENSE](LICENSE) for copyright and PolyForm Noncommercial 1.0.0 terms.
