import { mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import postcss from 'postcss';
import * as sass from 'sass';
import { sassOptions } from './sassOptions.mjs';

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
const styles = new URL('../styles/', import.meta.url);
let data;
const { css: tailwind } = sass.compileString(`
  @use '@/palettes';
  @use '@/styles/tailwind';
  $data: capture((
    palettes: palettes.$palettes,
    shadowRgb: palettes.$shadow-rgb,
    checkerboard: palettes.$checkerboard,
    accentSwatches: palettes.$accent-swatches,
    themeSwatches: palettes.$theme-swatches,
  ));
`, {
  ...sassOptions,
  functions: {
    'capture($data)': ([value]) => {
      data = toJs(value);
      return sass.sassNull;
    },
  },
});

const generated = `// Generated from palettes.scss by npm run build:palettes.\nexport default ${JSON.stringify(data, null, 2)} as const;\n`;
await writeFile(new URL('palettes.generated.ts', src), generated);

const dist = new URL('../dist/', import.meta.url);
await mkdir(dist, { recursive: true });
const tokens = sass.compile(fileURLToPath(new URL('tokens.scss', styles)), sassOptions);
await writeFile(new URL('tokens.css', dist), tokens.css);
await writeFile(new URL('tailwind.css', dist), tailwind);

// tailwind-merge must distinguish named typography from text colours.
const textStyles = [];
postcss.parse(tailwind).walkAtRules('utility', rule => {
  if (rule.params.startsWith('text-')) textStyles.push(rule.params.slice('text-'.length));
});
await writeFile(
  new URL('utils/textStyles.generated.ts', src),
  `// Generated from styles/theme.scss by npm run build:palettes.\nexport const TEXT_STYLES = ${JSON.stringify(textStyles, null, 2)} as const;\n`,
);
