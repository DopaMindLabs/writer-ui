import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { palettes, shadowRgb } from '../src/palettes.ts';

const variables = Object.entries(palettes).map(([theme, palette]) => {
  const selector = theme === 'light' ? ':root' : `[data-theme='${theme}']`;
  const declarations = Object.entries(palette).map(([key, value]) => `  --${key}: ${value};`);
  if (theme in shadowRgb) declarations.push(`  --shadow-overlay-rgb: ${shadowRgb[theme]};`);
  return [`${selector} {`, ...declarations, '}'].join('\n');
}).join('\n\n');

const colours = Object.keys(palettes.light).map(key => `  --color-${key}: var(--${key});`);
const mappings = ['@theme inline {', ...colours, '}'].join('\n');

const dist = new URL('../dist/', import.meta.url);
await mkdir(dist, { recursive: true });
for (const [file, css] of [['tokens.css', variables], ['theme.css', mappings]]) {
  const base = await readFile(new URL(`../styles/${file}`, import.meta.url), 'utf8');
  await writeFile(new URL(file, dist), `${css}\n\n${base}`);
}
