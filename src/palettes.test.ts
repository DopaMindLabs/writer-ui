// @vitest-environment node
import { globSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import tailwind from '@tailwindcss/postcss';
import postcss from 'postcss';
import { compileString } from 'sass';
import { palettes, themeNames } from '@dopamindlabs/writer-ui/palettes';

const resolve = createRequire(import.meta.url).resolve;

it('exposes fixed Sass colours and live theme variables without emitting duplicate themes', () => {
  const file = resolve('@dopamindlabs/writer-ui/palettes.scss');
  const compile = (rules: string) => compileString(`
    @use 'sass:map';
    @use 'palettes' as ui;
    ${rules}
  `, { loadPaths: [dirname(file)] }).css;
  const css = compile('.page { color: ui.token(ink); background: map.get(ui.$palettes, light, paper); }');
  expect(css).toContain('color: var(--ink)');
  expect(css).toContain(`background: ${palettes.light.paper}`);
  expect(css).not.toContain(':root');
  expect(compile('@include ui.themes;')).toContain(':root');
  expect(() => compile('.page { color: ui.token(missing); }')).toThrow(/Unknown colour token/);
});

const compileStyles = (rules: string) => {
  const file = resolve('@dopamindlabs/writer-ui/styles.scss');
  return compileString(`@use 'styles.scss' as ui; ${rules}`, { loadPaths: [dirname(file)] }).css;
};

it('loads the controls once and scopes Sass overrides to the host selector', () => {
  const css = compileStyles(`
    .editor {
      @include ui.controls((
        action-bg: ui.token(info),
        control-md: 2.5rem,
        font-sans: ("Writer Sans", sans-serif),
      ));
    }
  `);
  const root = postcss.parse(css);
  const buttons: string[] = [];
  const overrides: Record<string, string> = {};
  root.walkRules('.writer-button', rule => { buttons.push(rule.selector); });
  root.walkRules('.editor', rule => {
    rule.walkDecls(decl => { overrides[decl.prop] = decl.value; });
  });
  expect(buttons).toEqual(['.writer-button']);
  expect(overrides).toEqual({
    '--writer-action-bg': 'var(--info)',
    '--writer-control-md': '2.5rem',
    '--writer-font-sans': '"Writer Sans", sans-serif',
  });
  expect(css).not.toMatch(/@(apply|theme|utility|source)\b/);
});

it('catches misspelled control tokens during Sass compilation', () => {
  expect(() => compileStyles('.editor { @include ui.controls((control-mid: 2rem)); }'))
    .toThrow(/Unknown Writer control token: control-mid/);
});

it('ships the same colour tokens in the public palettes and CSS', () => {
  expect(themeNames).toEqual(['light', 'dark', 'hc-light', 'hc-dark']);
  const root = postcss.parse(readFileSync(resolve('@dopamindlabs/writer-ui/tokens.css'), 'utf8'));
  for (const theme of themeNames) {
    const selector = theme === 'light' ? ':root' : `[data-theme=${theme}]`;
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

it('ships the component classes and palette mappings through the Tailwind entry', async () => {
  const from = resolve('@dopamindlabs/writer-ui/tailwind.css');
  const colours = Object.keys(palettes.light);
  const input = '@import "tailwindcss" source(none);\n' + readFileSync(from, 'utf8')
    + `@source inline("bg-{${colours.join(',')}}");`;
  const { root } = await postcss([tailwind()]).process(input, { from });
  const componentClasses = (css: string) => new Set(css.match(/\.writer-[\w-]+/g));
  const compiled = readFileSync(resolve('@dopamindlabs/writer-ui/styles.css'), 'utf8');
  expect(componentClasses(root.toString())).toEqual(componentClasses(compiled));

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
    exclude: ['palettes.generated.ts', '**/*.{stories,fixture,test}.{ts,tsx}'],
  });
  expect(files).toContain(join('components', 'Swatch.tsx'));
  const literal = /#[\da-f]{3,8}\b|\b(?:rgba?|hsla?|oklch)\(\s*[\d.]/i;
  expect(files.filter(file => literal.test(readFileSync(join(source, file), 'utf8')))).toEqual([]);
});

const luminance = (hex: string): number => {
  const [r, g, b] = [1, 3, 5].map(at => {
    const channel = parseInt(hex.slice(at, at + 2), 16) / 255;
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

const contrast = (a: string, b: string): number => {
  const [low, high] = [luminance(a), luminance(b)].sort((x, y) => x - y);
  return (high + 0.05) / (low + 0.05);
};

describe.each(themeNames)('contrast in the %s palette', theme => {
  const palette = palettes[theme];
  const highContrast = theme.startsWith('hc');
  const text = highContrast ? 7 : 4.5;

  it.each(['ink', 'ink-2', 'ink-3'] as const)('keeps %s readable on the page', ink => {
    expect(contrast(palette[ink], palette.paper)).toBeGreaterThanOrEqual(text);
    expect(contrast(palette[ink], palette['paper-2'])).toBeGreaterThanOrEqual(text);
  });

  it.each(['danger', 'warning', 'success', 'info'] as const)('keeps %s readable on the page and in its box', role => {
    expect(contrast(palette[role], palette.paper)).toBeGreaterThanOrEqual(text);
    expect(contrast(palette[`${role}-base`], palette.paper)).toBeGreaterThanOrEqual(3);
    expect(contrast(palette[`${role}-bg-ink`], palette[`${role}-bg`])).toBeGreaterThanOrEqual(text);
    expect(contrast(palette[`${role}-bg-icon`], palette[`${role}-bg`])).toBeGreaterThanOrEqual(3);
  });

  it.each([1, 2, 3, 4, 5] as const)('keeps presence %i visible on the page', n => {
    expect(contrast(palette[`presence-${n}`], palette.paper)).toBeGreaterThanOrEqual(highContrast ? 7 : 3);
  });

  it.each(['yellow', 'pink', 'blue', 'green', 'ash'] as const)('keeps dark words readable on the %s highlight', name => {
    expect(contrast('#111111', palette[`hl-${name}`])).toBeGreaterThanOrEqual(7);
  });
});
