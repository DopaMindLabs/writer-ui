// @vitest-environment node
import { globSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join } from 'node:path';
import tailwind from '@tailwindcss/postcss';
import postcss from 'postcss';
import { palettes, themeNames } from '@dopamindlabs/writer-ui/palettes';

const resolve = createRequire(import.meta.url).resolve;

it('ships the same colour tokens in the public palettes and CSS', () => {
  expect(themeNames).toEqual(['light', 'dark', 'hc-light', 'hc-dark']);
  const root = postcss.parse(readFileSync(resolve('@dopamindlabs/writer-ui/tokens.css'), 'utf8'));
  for (const theme of themeNames) {
    const selector = theme === 'light' ? ':root' : `[data-theme='${theme}']`;
    const properties = new Map<string, string>();
    root.walkRules(selector, rule => {
      rule.walkDecls(decl => { properties.set(decl.prop, decl.value); });
    });
    expect(Object.keys(palettes[theme]).sort()).toEqual(Object.keys(palettes.light).sort());
    for (const [token, value] of Object.entries(palettes[theme])) {
      expect(properties.get('--' + token), `${theme} --${token}`).toBe(value);
    }
  }
});

it('maps each Tailwind colour to its CSS variable', async () => {
  const from = resolve('@dopamindlabs/writer-ui/tailwind.css');
  const colours = Object.keys(palettes.light);
  const input = '@import "tailwindcss" source(none);\n' + readFileSync(from, 'utf8')
    + `@source inline("bg-{${colours.join(',')}}");`;
  const { root } = await postcss([tailwind()]).process(input, { from });
  const backgrounds = new Map<string, string>();
  root.walkRules(rule => {
    rule.walkDecls('background-color', decl => { backgrounds.set(rule.selector, decl.value); });
  });
  for (const token of colours) {
    expect(backgrounds.get('.bg-' + token), token).toBe(`var(--${token})`);
  }
});

it('keeps literal colours out of component implementations', () => {
  const source = import.meta.dirname;
  const files = globSync('**/*.{ts,tsx}', {
    cwd: source,
    exclude: ['palettes.ts', '**/*.{stories,fixture,test}.{ts,tsx}'],
  });
  expect(files).toContain(join('components', 'Swatch.tsx'));
  const literal = /#[\da-f]{3,8}\b|\b(?:rgba?|hsla?|oklch)\(\s*[\d.]/i;
  expect(files.filter(file => literal.test(readFileSync(join(source, file), 'utf8')))).toEqual([]);
});
