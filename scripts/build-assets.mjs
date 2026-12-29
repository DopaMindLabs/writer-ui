import { cp, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { compile } from 'sass';
import postcss from 'postcss';
import tailwind from '@tailwindcss/postcss';
import { sassOptions } from './sassOptions.mjs';

const from = fileURLToPath(new URL('../styles/index.scss', import.meta.url));
const to = fileURLToPath(new URL('../dist/styles.css', import.meta.url));
const { css } = compile(from, sassOptions);
const result = await postcss([tailwind({ optimize: true })]).process(css, { from, to });

for (const warning of result.warnings()) process.emitWarning(warning.toString());
await writeFile(to, result.css);

// Keep the public Sass modules beside styles.css so apps need no private aliases.
for (const file of ['styles.scss', '_controls.scss', 'palettes.scss']) {
  await cp(new URL(`../src/${file}`, import.meta.url), new URL(`../dist/${file}`, import.meta.url));
}

// Native launchers read the installed files directly, outside the JS export map.
for (const platform of ['web', 'desktop', 'android', 'ios']) {
  await cp(
    new URL(`../src/icons/${platform}/`, import.meta.url),
    new URL(`../icons/${platform}/`, import.meta.url),
    { recursive: true },
  );
}
