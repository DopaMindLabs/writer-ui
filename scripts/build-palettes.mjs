import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import postcss from 'postcss';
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
const readStyle = file => readFile(new URL(`../styles/${file}`, import.meta.url), 'utf8');
const theme = await readStyle('theme.css');
const tokens = await readStyle('tokens.css');
await writeFile(new URL('tokens.css', dist), `${css}\n\n${tokens}`);

// tailwind-merge must distinguish named typography from text colours.
const textStyles = [];
postcss.parse(theme).walkAtRules('utility', rule => {
  if (rule.params.startsWith('text-')) textStyles.push(rule.params.slice('text-'.length));
});
// Include all named styles, even when only the Storybook catalogue uses one.
const textClasses = textStyles.map(name => `text-${name}`).join(' ');
await writeFile(new URL('theme.css', dist), `${mappings}\n\n${theme}\n@source inline("${textClasses}");\n`);
await writeFile(
  new URL('lib/textStyles.generated.ts', src),
  `// Generated from styles/theme.css by npm run build:palettes.\nexport const TEXT_STYLES = ${JSON.stringify(textStyles, null, 2)} as const;\n`,
);
