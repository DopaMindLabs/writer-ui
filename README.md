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

Load the shared variable fonts once alongside the component styles or [your SCSS entry](#use-with-scss). Writer UI ships the WOFF2 files locally. The browser selects the Unicode subsets it needs. Apps that supply their own fonts can omit the font import.

```tsx
import '@dopamindlabs/writer-ui/fonts.css';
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

Import controls and icon components together. Pass the component itself to `icon`. A named import lets the app bundler drop unused drawings.

```tsx
import { IconButton, MenuItem, RestoreIcon, SettingsIcon } from '@dopamindlabs/writer-ui';

export function Actions({ onRestore, onSettings }: { onRestore: () => void, onSettings: () => void }) {
  return (
    <>
      <IconButton icon={RestoreIcon} label="Restore" onClick={onRestore} />
      <MenuItem icon={SettingsIcon} label="Settings" onClick={onSettings} />
    </>
  );
}
```

Every [named icon](src/elements/icons/index.ts) is available from both `@dopamindlabs/writer-ui` and `@dopamindlabs/writer-ui/icons`, including custom drawings. The `/icons` entry also keeps the original names. For example, importing `RestoreIcon` or `RotateCcw` from `/icons` gives you the same component. Browse both names in Storybook under **Foundations → InterfaceIcons → Every Icon**.

When migrating, replace strings such as `icon="search"` with `icon={SearchIcon}`. Give each rail item an explicit `icon` alongside its `id` and `label`. Use `IconSource` to type an icon prop. See the [design guide](docs/design-system.md#interface-icons) for adding icons.

[Launcher artwork](docs/design-system.md#app-icons) is grouped by platform. Any app can use the monogram, journal, pencil or page mark. For example, use `@dopamindlabs/writer-ui/icons/web/pencil-icon.svg` for the pencil and `@dopamindlabs/writer-ui/icons/desktop/monogram.icns` for the desktop monogram.

For the page mark, use `@dopamindlabs/writer-ui/icons/web/page-icon.svg` and the matching `page-32x32.png`, `page-128x128.png`, `page-128x128@2x.png`, `page.png`, `page.icns` and `page.ico` in `icons/desktop/`.

Native builds can use the pencil artwork under `@dopamindlabs/writer-ui/icons/android` and `@dopamindlabs/writer-ui/icons/ios/pencil-1024.png`.

## Use with Tailwind CSS 4

If your app already builds its own Tailwind stylesheet, use the following imports in place of the compiled stylesheet. The `/tailwind.css` entry includes the tokens and theme and tells Tailwind where to find the component classes. Writer also loads `tailwindcss-animate` through its Tailwind configuration.

```css
@import 'tailwindcss';
@import '@dopamindlabs/writer-ui/fonts.css';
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

### Component conventions

- Name components and their files in PascalCase. Give functions verb-led names, local values descriptive names and booleans names such as `isOpen` and `hasOptions`. Reserve uppercase snake case for shared constants.
- Use `onChange` for an event prop and `handleChange` for its local handler. Keep native field events separate from `onValueChange`. Preserve the existing public API when refactoring.
- Prefer early returns. Extract repeated logic and avoid nested ternaries. Explain the reason for unusual behaviour in a short comment.
- Write examples in British English and sentence case. Name the action, such as **Save changes**. Pass translated copy, including accessible names, from the host.
- Check keyboard focus, touch input, long labels and narrow layouts in Storybook. Review disabled, selected and error states in every theme. Include a test for the user action that previously failed.

### Where code belongs

| Folder | Responsibility | Example |
| --- | --- | --- |
| [src/libs](src/libs/) | Re-export approved dependency APIs. | `icons.ts` selects drawings from Lucide. `radix/Dialog.ts` exposes the dialog parts. |
| [src/elements](src/elements/) | Build shared controls from HTML and library wrappers. | `InputBase` handles native inputs. `Icon` sizes a supplied drawing. `DialogSurface` mounts the overlay and panel. |
| [src/components](src/components/) | Compose elements and other components. | `IconButton` combines `ButtonBase` and `Icon`. `DialogContent` adds a labelled close button to `DialogSurface`. |
| [src/utils](src/utils/) | Share application-independent logic. | `cn` merges classes and `formatChord` formats keyboard shortcuts. |
| [src/hooks](src/hooks/) | Share React behaviour. | `useObjectUrl` releases a blob URL after use. |
| [src/icons](src/icons/) | Store launcher artwork by platform. | The build copies the web and native assets into the installed package. |

Only `libs` imports external dependencies in production code. Keep the wrappers free of presentation and behaviour. Put native controls in elements and keep ordinary layout tags such as `div` and `span` beside their content. The package root is for consumers. Within the library, import the module that owns the element or component.

Keep tests, snapshots and stories beside the code they cover. Name each file after its export. Group related parts in a folder with an `index.ts`, such as `Tooltip/`. Keep shared hooks in [src/hooks](src/hooks/) and component-specific helpers with their component.

Use `@/` for imports across folders in TypeScript and Sass, such as `@/elements/Icon.js` and `@use '@/palettes'`. Keep sibling imports relative. The `@/` alias points to `src/` and `@/styles/` points to the top-level `styles/` folder. Vitest and the Sass build read the mappings from `tsconfig.json`. Keep the Vite aliases in `.storybook/main.ts` in sync.

The build rewrites TypeScript aliases to relative ESM paths. It copies the public Sass modules from `src/` into `dist/` alongside the compiled CSS. Use sibling imports inside those modules so consuming apps need no alias configuration.

Keep the `.js` extension on module paths. Give each public subpath a `types` and a `default` entry in `package.json`. Name the subpath after its file or folder, such as `./Tooltip`. Add shared exports to `src/index.ts` where appropriate. Keep optional dependencies outside that root entry.

## Host Storybook on Vercel

Import `DopaMindLabs/writer-ui` as a Vercel project. Keep the repository root as the project root and use Node.js 24. Use `develop` as the production branch to publish the latest merged components and get a preview for each pull request.

[vercel.json](vercel.json) selects the Storybook preset, runs `npm ci` and `npm run build-storybook`, and serves `storybook-static/` at `/`. Keep npm lifecycle scripts enabled to build the library during installation. Storybook uses its own `iframe.html` and `index.json` files, so leave those paths free of redirects.

## Origin and licence

Extracted from [DopaMindLabs/writer at a081310](https://github.com/DopaMindLabs/writer/tree/a08131068d98c905fa36fb0503d3548909078479/packages/writer-ui). See [LICENSE](LICENSE) for copyright and PolyForm Noncommercial 1.0.0 terms.
