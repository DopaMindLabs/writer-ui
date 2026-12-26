import { fileURLToPath, URL } from 'node:url';
import { strict as assert } from 'node:assert';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import postcss from 'postcss';
import tailwind from '@tailwindcss/postcss';

const pkg = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));

test('installs independently under the public scope', () => {
  assert.equal(pkg.name, '@dopamindlabs/writer-ui');
  assert.equal(pkg.private, true);
  assert.equal(pkg.peerDependenciesMeta['react-router-dom'].optional, true);
  assert.equal('writer-qr' in pkg.dependencies, false);
  assert.equal(Object.keys(pkg.exports).filter(key => key !== '.' && typeof pkg.exports[key] === 'object').length, 107);
});

test('each public entry loads from the built package with declarations', async () => {
  for (const [path, entry] of Object.entries(pkg.exports)) {
    if (typeof entry === 'string') continue;
    const name = pkg.name + path.slice(1);
    assert.ok(import.meta.resolve(name).endsWith(entry.default.slice(1)), name);
    const declarations = readFileSync(new URL('../' + entry.types, import.meta.url), 'utf8');
    assert.doesNotMatch(declarations, /writer-qr|['"]@\//, name);
    assert.ok(Object.keys(await import(name)).length, name);
  }
});

test('the public palettes and CSS variables agree in every theme', async () => {
  const { palettes, themeNames } = await import(pkg.name + '/palettes');
  assert.equal((await import(pkg.name)).palettes, palettes);
  assert.deepEqual(themeNames, ['light', 'dark', 'hc-light', 'hc-dark']);
  const css = readFileSync(new URL(import.meta.resolve(pkg.name + '/tokens.css')), 'utf8');
  const root = postcss.parse(css);
  for (const theme of themeNames) {
    const selector = theme === 'light' ? ':root' : `[data-theme='${theme}']`;
    const properties = new Map();
    root.walkRules(selector, rule => {
      rule.walkDecls(decl => { properties.set(decl.prop, decl.value); });
    });
    assert.deepEqual(Object.keys(palettes[theme]).sort(), Object.keys(palettes.light).sort());
    for (const [token, value] of Object.entries(palettes[theme])) {
      assert.equal(properties.get('--' + token), value, `${theme} --${token}`);
    }
  }
});

test('compiled stylesheet exposes four themes and component styles', () => {
  const css = readFileSync(new URL(import.meta.resolve(pkg.name + '/styles.css')), 'utf8');
  for (const key of [':root', 'hc-light', 'hc-dark', 'dark', '--ink:', '--paper:', '.bg-ink', '.text-paper', '.shadow-overlay-dialog', 'prefers-reduced-motion']) {
    assert.ok(css.includes(key), key);
  }
});

test('Tailwind hosts discover component classes through the public stylesheet', async () => {
  const from = fileURLToPath(import.meta.resolve(pkg.name + '/tailwind.css'));
  const { palettes } = await import(pkg.name + '/palettes');
  const colours = Object.keys(palettes.light);
  const input = '@import "tailwindcss" source(none);\n' + readFileSync(from, 'utf8')
    + `@source inline("bg-{${colours.join(',')}}");`;
  const { css, root } = await postcss([tailwind()]).process(input, { from });
  const backgrounds = new Map();
  root.walkDecls('background-color', decl => { backgrounds.set(decl.parent.selector, decl.value); });
  for (const token of colours) {
    assert.equal(backgrounds.get('.bg-' + token), `var(--${token})`, token);
  }
  for (const selector of ['--ink:', '.bg-ink', '.text-paper', '.shadow-overlay-dialog']) {
    assert.ok(css.includes(selector), selector);
  }
});

test('exposes Lucide and custom icons through one public entry', async () => {
  const icons = await import(pkg.name + '/icons');
  for (const name of ['Search', 'Brush', 'StrokeSample', 'BookCheck', 'Heading4', 'ListOrdered']) {
    assert.ok(icons[name], name);
  }
});

test('ships standard, maskable and monochrome web icons for every mark', () => {
  for (const mark of ['monogram', 'journal', 'brush', 'page']) {
    for (const variant of ['', '-maskable', '-monochrome']) {
      const url = import.meta.resolve(pkg.name + '/icons/web/' + mark + '-icon' + variant + '.svg');
      assert.match(readFileSync(new URL(url), 'utf8'), /<svg\b/);
    }
  }
});

test('exposes the shared layout, navigation and editing components', async () => {
  const ui = await import(pkg.name);
  for (const name of [
    'InspectorRail', 'SplitPanes', 'FormattingButton', 'FormattingToolbar', 'ToolbarSeparator', 'ReaderPanel',
    'PageControls', 'PageThumbnail', 'ZoomControls', 'TextSetting', 'SecretField',
    'DeleteConfirmField', 'DiffRow', 'QuickSettingRow', 'ActionItem', 'MetaRow', 'ControlRow',
  ]) {
    assert.ok(ui[name], name);
  }
  for (const name of ['SheetMenuLink', 'PopoverMenuItem', 'QuickLink', 'TabLink']) {
    assert.ok((await import(pkg.name + '/' + name))[name], name);
  }
});
