import { globSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { Button } from '@dopamindlabs/writer-ui/Button';
import { Glyph } from '@dopamindlabs/writer-ui/Glyph';
import { Icon } from '@dopamindlabs/writer-ui/Icon';
import * as writerUI from '@dopamindlabs/writer-ui';
import * as catalogue from '@dopamindlabs/writer-ui/icons';
import { IconButton, RestoreIcon, SearchIcon, CloseIcon } from '@dopamindlabs/writer-ui';
import { RotateCcw, X, Bookmark, MessageSquarePlus, Pipette, Search, StrokeSample, TextAlignStart } from '@dopamindlabs/writer-ui/icons';
import { StatusGlyph } from '@dopamindlabs/writer-ui/StatusGlyph';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from '@dopamindlabs/writer-ui/Dialog';
import { TextArea } from '@dopamindlabs/writer-ui/TextArea';
import { TextField } from '@dopamindlabs/writer-ui/TextField';
import { SearchField } from '@dopamindlabs/writer-ui/SearchField';
import { SwitchRow } from '@dopamindlabs/writer-ui/SwitchRow';
import { expectDecorativeIcon } from '@/elements/icons/expectIcon.fixture.js';
import * as namedIcons from '@/elements/icons/index.js';

it('exports every named icon from both the package root and the icon catalogue', () => {
  const names = Object.keys(namedIcons) as (keyof typeof namedIcons)[];
  const drawings = new Set(names.map(name => writerUI[name]));
  for (const name of names) {
    const icon = writerUI[name];
    expect(catalogue[name], name).toBe(icon);
    expect(catalogue, name).toHaveProperty(icon.displayName ?? '', icon);
  }
  for (const [name, drawing] of Object.entries(catalogue)) {
    if (drawing !== catalogue.createLucideIcon) expect(drawings, name).toContain(drawing);
  }
});

it('ships each launcher asset at its public icon path', () => {
  const resolve = createRequire(import.meta.url).resolve;
  const assets = globSync('icons/*/**/*.*', { cwd: 'src' });
  expect(assets.length).toBeGreaterThan(0);
  for (const path of assets) {
    const installed = resolve(`@dopamindlabs/writer-ui/${path.replaceAll('\\', '/')}`);
    expect(readFileSync(installed).equals(readFileSync(`src/${path}`)), path).toBe(true);
  }
});

it('resets the switch button with the published stylesheet alone', () => {
  const css = createRequire(import.meta.url).resolve('@dopamindlabs/writer-ui/styles.css');
  render(
    <div style={{ fontFamily: 'Georgia', fontSize: '18px' }}>
      <style>{readFileSync(css, 'utf8')}</style>
      <SwitchRow label="Show guides" checked={false} onChange={vi.fn()} />
    </div>,
  );
  const style = getComputedStyle(screen.getByRole('switch', { name: 'Show guides' }));
  expect(style.backgroundColor).toBe('rgba(0, 0, 0, 0)');
  expect(style.borderTopWidth).toBe('0px');
  expect(style.paddingLeft).toBe('0px');
  expect(style.fontFamily).toBe('Georgia');
  expect(style.fontSize).toBe('18px');
});

it('sets Geist for the page and its controls with the published stylesheet alone', () => {
  const css = createRequire(import.meta.url).resolve('@dopamindlabs/writer-ui/styles.css');
  render(<><style>{readFileSync(css, 'utf8')}</style><p>Text</p><button>Plain</button></>);
  expect(getComputedStyle(screen.getByText('Text')).fontFamily).toMatch(/^Geist/);
  expect(getComputedStyle(screen.getByRole('button')).fontFamily).toMatch(/^Geist/);
});

it('orders the page font before the utilities, so a class on the body can change it', () => {
  const css = readFileSync(createRequire(import.meta.url).resolve('@dopamindlabs/writer-ui/styles.css'), 'utf8');
  // jsdom ignores layer order, so read it from where each layer first appears.
  const page = css.search(/@layer base\b/);
  expect(page).toBeGreaterThan(-1);
  expect(page).toBeLessThan(css.search(/@layer writer-utilities\b/));
});

it('composes a keyboard-operable search dialog using only the public package', async () => {
  const user = userEvent.setup();
  const input = createRef<HTMLInputElement>();
  render(
    <Dialog>
      <DialogTrigger asChild>
        <Button>Find</Button>
      </DialogTrigger>
      <DialogContent closeLabel="Close">
        <DialogTitle>Search</DialogTitle>
        <DialogDescription>Enter a title</DialogDescription>
        <SearchField clearLabel="Clear" ref={input} aria-label="Title" />
      </DialogContent>
    </Dialog>,
  );

  const trigger = screen.getByRole('button', { name: 'Find' });
  await user.tab();
  expect(trigger).toHaveFocus();
  await user.keyboard('{Enter}');
  expect(await screen.findByRole('dialog', { name: 'Search' })).toHaveAccessibleDescription(
    'Enter a title',
  );
  expect(input.current).toBe(screen.getByRole('searchbox', { name: 'Title' }));
  expect(input.current).toHaveFocus();
  await user.keyboard('{Escape}');
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  expect(trigger).toHaveFocus();
});

it('allows tabbing through invalid fields and announces each error', async () => {
  const user = userEvent.setup();
  render(
    <>
      <TextField aria-label="Title" error />
      <TextArea aria-label="Abstract" error />
    </>,
  );

  for (const name of ['Title', 'Abstract']) {
    await user.tab();
    const field = screen.getByRole('textbox', { name });
    expect(field).toHaveFocus();
    expect(field).toHaveAttribute('aria-invalid', 'true');
  }
});

it('keeps focus and keyboard activation when the button icon changes', async () => {
  const user = userEvent.setup();
  const onClick = vi.fn();
  const { rerender } = render(<IconButton icon={Search} label="Find" onClick={onClick} />);
  expectDecorativeIcon(screen.getByRole('button', { name: 'Find' }), Search);
  await user.tab();
  await user.keyboard('{Enter}');
  rerender(<IconButton icon={SearchIcon} label="Find" onClick={onClick} />);
  expectDecorativeIcon(screen.getByRole('button', { name: 'Find' }), Search);
  rerender(<IconButton icon={RestoreIcon} label="Restore" onClick={onClick} />);
  const restore = screen.getByRole('button', { name: 'Restore' });
  expect(restore).toHaveFocus();
  expectDecorativeIcon(restore, RotateCcw);
  await user.click(restore);
  rerender(<IconButton icon={CloseIcon} label="Close" />);
  expectDecorativeIcon(screen.getByRole('button', { name: 'Close' }), X);
  expect(onClick).toHaveBeenCalledTimes(2);
});

it('renders Writer and Paper tools alongside the custom stroke preview', () => {
  render(
    <>
      <IconButton icon={TextAlignStart} label="Align left" />
      <IconButton icon={Pipette} label="Pick colour" />
      <IconButton icon={StrokeSample} label="Stroke width" strokeWidth={6} />
    </>,
  );
  expectDecorativeIcon(screen.getByRole('button', { name: 'Align left' }), TextAlignStart);
  expectDecorativeIcon(screen.getByRole('button', { name: 'Pick colour' }), Pipette);
  const preview = screen.getByRole('button', { name: 'Stroke width' });
  expectDecorativeIcon(preview, StrokeSample);
  expect(preview.querySelector('svg')).toHaveAttribute('stroke-width', '6');
});

it('lets keyboard users move from a bookmarked page to adding a note', async () => {
  const user = userEvent.setup();
  const onNote = vi.fn();
  render(
    <>
      <IconButton variant="tool" icon={Bookmark} label="Bookmark this page" active />
      <IconButton variant="tool" icon={MessageSquarePlus} label="Add note" onClick={onNote} />
    </>,
  );
  const bookmark = screen.getByRole('button', { name: 'Bookmark this page', pressed: true });
  const note = screen.getByRole('button', { name: 'Add note' });
  expectDecorativeIcon(bookmark, Bookmark);
  expectDecorativeIcon(note, MessageSquarePlus);
  expect(note).not.toHaveAttribute('aria-pressed');
  await user.tab();
  expect(bookmark).toHaveFocus();
  await user.tab();
  await user.keyboard('{Enter}');
  expect(onNote).toHaveBeenCalledOnce();
});

it('composes a labelled search button and result count through the public glyph entries', () => {
  render(
    <>
      <Glyph label="Search"><Icon icon={SearchIcon} /></Glyph>
      <StatusGlyph role="status">3 results</StatusGlyph>
    </>,
  );
  const search = screen.getByRole('button', { name: 'Search' });
  expectDecorativeIcon(search, Search);
  expect(screen.getByRole('status')).toHaveTextContent('3 results');
});
