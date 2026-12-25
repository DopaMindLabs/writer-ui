import { cp, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import postcss from 'postcss';
import tailwind from '@tailwindcss/postcss';

const from = fileURLToPath(new URL('../styles/index.css', import.meta.url));
const to = fileURLToPath(new URL('../dist/styles.css', import.meta.url));
const result = await postcss([tailwind({ optimize: true })]).process(
  await readFile(from, 'utf8'), { from, to },
);

for (const warning of result.warnings()) process.emitWarning(warning.toString());
await writeFile(to, result.css);

// Native launchers read the installed files directly, outside the JS export map.
for (const platform of ['web', 'desktop', 'android', 'ios']) {
  await cp(
    new URL(`../src/icons/${platform}/`, import.meta.url),
    new URL(`../icons/${platform}/`, import.meta.url),
    { recursive: true },
  );
}
