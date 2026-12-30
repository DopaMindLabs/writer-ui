// @vitest-environment node
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, resolve } from 'node:path';
import postcss from 'postcss';
import { expect, it } from 'vitest';

it('ships the full upright and italic weight ranges under the names used by Writer', () => {
  const entry = createRequire(import.meta.url).resolve('@dopamindlabs/writer-ui/fonts.css');
  const css = postcss.parse(readFileSync(entry, 'utf8'));
  const faces = new Set<string>();

  css.walkAtRules('font-face', rule => {
    const face = new Map<string, string>();
    rule.walkDecls(({ prop, value }) => { face.set(prop, value); });
    const family = face.get('font-family')?.replaceAll("'", '');
    faces.add(`${family} ${face.get('font-style')} ${face.get('font-weight')}`);
    expect(face.get('font-display')).toBe('swap');
    expect(face.get('unicode-range')).toMatch(/^U\+/);
    const file = /^url\(['"]?(\.\/fonts\/[\w-]+\.woff2)['"]?\)/.exec(face.get('src') ?? '');
    expect(file).toBeTruthy();
    if (file) {
      const bytes = readFileSync(resolve(dirname(entry), file[1]));
      expect(bytes.toString('ascii', 0, 4)).toBe('wOF2');
    }
  });

  expect(faces).toEqual(new Set([
    'Geist normal 100 900', 'Geist italic 100 900',
    'Geist Mono normal 100 900', 'Geist Mono italic 100 900',
    'Source Serif 4 normal 200 900', 'Source Serif 4 italic 200 900',
  ]));
});
