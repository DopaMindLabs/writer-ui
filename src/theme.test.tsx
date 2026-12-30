import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join } from 'node:path';
import type { CSSProperties } from 'react';
import { preprocessCSS, resolveConfig } from 'vite';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Button } from '@dopamindlabs/writer-ui/Button';
import { Checkbox } from '@dopamindlabs/writer-ui/Checkbox';
import { Chip } from '@dopamindlabs/writer-ui/Chip';
import { IconButton } from '@dopamindlabs/writer-ui/IconButton';
import { Link } from '@dopamindlabs/writer-ui/Link';
import { MenuItem } from '@dopamindlabs/writer-ui/MenuItem';
import { PillToggle } from '@dopamindlabs/writer-ui/PillToggle';
import { PlaceholderChips, PlaceholderToggle } from '@dopamindlabs/writer-ui/placeholders';
import { Select } from '@dopamindlabs/writer-ui/Select';
import { TextArea } from '@dopamindlabs/writer-ui/TextArea';
import { TextField } from '@dopamindlabs/writer-ui/TextField';
import { BrushIcon, Dialog, FormattingButton, SettingsIcon, SheetContent, Slider, Swatch } from '@dopamindlabs/writer-ui';

const resolve = createRequire(import.meta.url).resolve;
const styles = readFileSync(resolve('@dopamindlabs/writer-ui/styles.css'), 'utf8');

it('uses the editor theme when a reader selects an option and leaves the rest of the page unchanged', async () => {
  const user = userEvent.setup();
  const config = await resolveConfig({ configFile: false }, 'build');
  const { code } = await preprocessCSS(`
    @use '@dopamindlabs/writer-ui' as ui;
    .editor {
      @include ui.controls((
        action-bg: ui.token(info),
        control-md: 40px,
        font-sans: ("Writer Sans", sans-serif),
      ));
    }
  `, join(import.meta.dirname, 'editor.scss'), config);
  render(
    <>
      <style>{code}</style>
      <style>{':root { --info: purple; --ink: black; }'}</style>
      <Button>Home</Button>
      <section className="editor">
        <Checkbox label="Include title" />
        <Button>Save</Button>
      </section>
    </>,
  );

  const option = screen.getByRole('checkbox', { name: 'Include title' });
  expect(option).not.toBeChecked();
  await user.click(screen.getByText('Include title'));

  expect(option).toBeChecked();
  expect(getComputedStyle(option).backgroundColor).toBe('rgb(128, 0, 128)');
  const save = getComputedStyle(screen.getByRole('button', { name: 'Save' }));
  expect(save.backgroundColor).toBe('rgb(128, 0, 128)');
  expect(save.height).toBe('40px');
  expect(save.fontFamily).toContain('Writer Sans');
  const home = getComputedStyle(screen.getByRole('button', { name: 'Home' }));
  expect(home.backgroundColor).toBe('rgb(0, 0, 0)');
  expect(home.fontFamily).toContain('Geist');
});

it('applies host typography to controls, menu items and previews', () => {
  render(
    <>
      <style>{styles}</style>
      <style>{`:root {
        --writer-font-sans: Arial;
        --writer-text-control: 17px;
        --writer-text-caption: 15px;
      }`}</style>
      <Button>Save</Button>
      <MenuItem label="Open" />
      <Chip>Draft</Chip>
      <PlaceholderChips options={['Preview']} />
    </>,
  );

  const controls = [
    [screen.getByRole('button', { name: 'Save' }), '17px'],
    [screen.getByRole('button', { name: 'Open' }), '17px'],
    [screen.getByRole('button', { name: 'Draft' }), '15px'],
    [screen.getByText('Preview'), '15px'],
  ] as const;
  for (const [control, size] of controls) {
    const style = getComputedStyle(control);
    expect(style.fontFamily).toBe('Arial');
    expect(style.fontSize).toBe(size);
  }
});

it('shares the action colour between selected controls and their previews', () => {
  const { container } = render(
    <div>
      <style>{styles}</style>
      <style>{':root { --writer-action-bg: purple; }'}</style>
      <Button>Save</Button>
      <Chip active>Draft</Chip>
      <PillToggle label="Enabled" on onToggle={vi.fn()} />
      <PlaceholderChips options={['Preview']} />
      <PlaceholderToggle on />
    </div>,
  );
  const controls = [
    ...screen.getAllByRole('button'),
    screen.getByRole('switch'),
    screen.getByText('Preview'),
    container.querySelector('span.writer-toggle')!,
  ];
  for (const control of controls) {
    expect(getComputedStyle(control).backgroundColor).toBe('rgb(128, 0, 128)');
  }
});

it('keeps the error colour when keyboard focus moves through invalid controls', async () => {
  const user = userEvent.setup();
  render(
    <>
      <style>{styles}</style>
      <style>{':root { --danger-base: red; --ink: blue; }'}</style>
      <TextField aria-label="Title" error />
      <TextArea aria-label="Summary" error />
      <Select aria-label="Category" options={[]} error />
    </>,
  );
  for (const label of ['Title', 'Summary', 'Category']) {
    await user.tab();
    const control = screen.getByLabelText(label);
    expect(control).toHaveFocus();
    expect(getComputedStyle(control).outlineStyle).toBe('solid');
    const surface = control.closest('.writer-field-line, .writer-field-frame')!;
    expect(getComputedStyle(surface).borderBottomColor).toBe('rgb(255, 0, 0)');
  }
});

it.each(['hc-light', 'hc-dark'])('marks a highlighted menu item in %s even on a flat palette', theme => {
  render(
    <div data-theme={theme}>
      <style>{styles}</style>
      <MenuItem label="Open" data-highlighted="" />
      <MenuItem label="Save" />
    </div>,
  );
  expect(getComputedStyle(screen.getByRole('button', { name: 'Open' })).outlineStyle).toBe('solid');
  expect(getComputedStyle(screen.getByRole('button', { name: 'Save' })).outlineStyle).not.toBe('solid');
});

const drawingTools = (
  <>
    <style>{styles}</style>
    <style>{':root { --ink: black; --paper: white; }'}</style>
    <IconButton variant="tool" icon={BrushIcon} label="Brush" active />
    <IconButton icon={SettingsIcon} label="Settings" active />
  </>
);

it('marks an icon button that is on with a black icon and no fill', () => {
  render(<div data-theme="light">{drawingTools}</div>);
  for (const name of ['Brush', 'Settings']) {
    const style = getComputedStyle(screen.getByRole('button', { name, pressed: true }));
    expect(style.backgroundColor).toBe('rgba(0, 0, 0, 0)');
    expect(style.color).toBe('rgb(0, 0, 0)');
  }
});

it.each([
  { 'data-theme': 'light', 'data-icons-on': 'filled' },
  { 'data-theme': 'hc-light' },
])('fills every icon button that is on with %o', (theme) => {
  render(<div {...theme} style={{ '--ink': 'black', '--paper': 'white' } as CSSProperties}>{drawingTools}</div>);
  for (const name of ['Brush', 'Settings']) {
    const style = getComputedStyle(screen.getByRole('button', { name, pressed: true }));
    expect(style.backgroundColor).toBe('rgb(0, 0, 0)');
    expect(style.color).toBe('rgb(255, 255, 255)');
  }
});

it.each(['standard', 'enhanced'])('leaves a one-pixel gap around filled buttons with %s keyboard focus', async (focus) => {
  const user = userEvent.setup();
  render(
    <div data-theme="dark" data-focus={focus}>
      <style>{styles}</style>
      <Button>Save</Button>
      <Button kind="dangerous">Delete</Button>
      <Link kind="primary" href="/preview">Preview</Link>
      <Button kind="secondary">Cancel</Button>
    </div>,
  );

  for (const name of ['Save', 'Delete', 'Preview']) {
    const control = screen.getByText(name);
    await user.tab();
    expect(control).toHaveFocus();
    const style = getComputedStyle(control);
    expect(style.getPropertyValue('--tw-ring-offset-width')).toBe('1px');
    expect(style.getPropertyValue('--tw-ring-offset-color')).toBe(style.getPropertyValue('--paper'));
    if (focus === 'enhanced') expect(style.outlineOffset).toBe('1px');
  }

  await user.tab();
  const cancel = screen.getByRole('button', { name: 'Cancel' });
  expect(cancel).toHaveFocus();
  expect(getComputedStyle(cancel).getPropertyValue('--tw-ring-offset-width')).not.toBe('1px');
});

it('thickens the ring around a focused button when the reader asks for a stronger focus', async () => {
  const user = userEvent.setup();
  render(
    <div data-focus="enhanced">
      <style>{styles}</style>
      <Button>Save</Button>
    </div>,
  );

  await user.tab();

  const save = getComputedStyle(screen.getByRole('button', { name: 'Save' }));
  expect(save.getPropertyValue('--tw-ring-shadow')).toContain('2px');
});

it.each([
  { focus: 'standard', offset: '2px' },
  { focus: 'enhanced', offset: '3px' },
])('keeps the selection and $focus keyboard focus rings separate on a swatch', async ({ focus, offset }) => {
  const user = userEvent.setup();
  render(
    <div data-focus={focus}>
      <style>{styles}</style>
      <Swatch colour="red" label="Red" selected onSelect={vi.fn()} />
    </div>,
  );
  await user.tab();
  const swatch = screen.getByRole('button', { name: 'Red', pressed: true });
  expect(swatch).toHaveFocus();
  const style = getComputedStyle(swatch);
  expect(style.outlineStyle).toBe('solid');
  expect(style.outlineOffset).toBe(offset);
});

it('keeps long sheet content scrollable inside the viewport', () => {
  render(
    <>
      <style>{styles}</style>
      <Dialog open>
        <SheetContent side="bottom" title="Options">
          <div style={{ minHeight: '200vh' }}>Choices</div>
        </SheetContent>
      </Dialog>
    </>,
  );
  expect(getComputedStyle(screen.getByRole('dialog')).overflowY).toBe('auto');
});

it.each([
  { 'data-theme': 'light', 'data-icons-on': 'filled' },
  { 'data-theme': 'hc-light' },
  { 'data-theme': 'hc-dark' },
])('preserves selected icon colours on hover with %o', (theme) => {
  render(
    <div {...theme} style={{ '--ink': 'black', '--paper': 'white', '--paper-2': 'gray' } as CSSProperties}>
      {/* jsdom has no pointing device. An attribute has the same specificity as :hover. */}
      <style>{styles.replaceAll(':hover', '[data-hover]')}</style>
      <IconButton icon={SettingsIcon} label="Settings" active />
      <IconButton variant="tool" icon={BrushIcon} label="Brush" active />
      <IconButton icon={SettingsIcon} label="Open menu" data-state="open" />
      <IconButton icon={SettingsIcon} label="Current page" aria-current="page" />
      <FormattingButton ariaLabel="Bold" label="B" active onPress={vi.fn()} />
    </div>,
  );
  for (const button of screen.getAllByRole('button')) {
    button.setAttribute('data-hover', '');
    const style = getComputedStyle(button);
    expect(style.backgroundColor).toBe('rgb(0, 0, 0)');
    expect(style.color).toBe('rgb(255, 255, 255)');
  }
});

it('dims only the disabled slider track so the label and value remain legible', () => {
  render(
    <>
      <style>{styles}</style>
      <Slider label="Reading width" value={60} disabled onChange={vi.fn()} />
    </>,
  );
  const input = screen.getByRole('slider');
  expect(input).toBeDisabled();
  const root = input.closest('.writer-slider')!;
  expect(getComputedStyle(root).opacity).toBe('1');
  expect(getComputedStyle(root.querySelector('.writer-slider-track')!).opacity).toBe('0.5');
});
