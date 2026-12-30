import { cp, glob, mkdir, readFile, writeFile } from 'node:fs/promises';

const output = new URL('../dist/fonts/', import.meta.url);
await mkdir(output, { recursive: true });

// Keep Fontsource's Unicode subsets and weight ranges, with the family names
// already used by the controls, editor, and canvas text measurements.
const sheets = [];
for (const id of ['geist', 'geist-mono', 'source-serif-4']) {
  const root = new URL('.', import.meta.resolve(`@fontsource-variable/${id}`));
  const files = new URL('files/', root);
  for (const entry of ['wght.css', 'wght-italic.css']) {
    const css = await readFile(new URL(entry, root), 'utf8');
    sheets.push(css.replaceAll(" Variable'", "'").replaceAll('./files/', './fonts/'));
  }
  for await (const name of glob('*-wght-*.woff2', { cwd: files })) {
    await cp(new URL(name, files), new URL(name, output));
  }
  await cp(new URL('LICENSE', root), new URL(`${id}-LICENSE.txt`, output));
}
await writeFile(new URL('../fonts.css', output), sheets.join('\n'));
