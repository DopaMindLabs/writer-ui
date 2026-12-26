import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import * as sass from 'sass';

// Read Sass values directly so the JS package needs neither a CSS loader nor a DOM.
const toJs = value => {
  if (value instanceof sass.SassMap) {
    return Object.fromEntries([...value.contents].map(([key, item]) => [key.assertString().text, toJs(item)]));
  }
  if (value instanceof sass.SassList) return value.asList.toArray().map(toJs);
  if (value instanceof sass.SassString) return value.text;
  if (value instanceof sass.SassColor) return value.toString();
  throw new Error(`Unexpected palette value: ${value}`);
};

const src = new URL('../src/', import.meta.url);
let data;
const { css } = sass.compileString(`
  @use 'palettes' as p;
  $data: capture((
    palettes: p.$palettes,
    shadowRgb: p.$shadow-rgb,
    checkerboard: p.$checkerboard,
    accentSwatches: p.$accent-swatches,
    themeSwatches: p.$theme-swatches,
  ));
  @include p.themes;
`, {
  loadPaths: [fileURLToPath(src)],
  functions: {
    'capture($data)': ([value]) => {
      data = toJs(value);
      return sass.sassNull;
    },
  },
});

const generated = `// Generated from palettes.scss by npm run build:palettes.\nexport default ${JSON.stringify(data, null, 2)} as const;\n`;
await writeFile(new URL('palettes.generated.ts', src), generated);

const colours = Object.keys(data.palettes.light).map(key => `  --color-${key}: var(--${key});`);
const mappings = ['@theme inline {', ...colours, '}'].join('\n');
const dist = new URL('../dist/', import.meta.url);
await mkdir(dist, { recursive: true });
for (const [file, rules] of [['tokens.css', css], ['theme.css', mappings]]) {
  const base = await readFile(new URL(`../styles/${file}`, import.meta.url), 'utf8');
  await writeFile(new URL(file, dist), `${rules}\n\n${base}`);
}
