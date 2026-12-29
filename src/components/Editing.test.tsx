import { act, fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, expect, it, vi } from 'vitest';
import { FormattingButton } from './FormattingButton.js';
import { CopyButton } from './CopyButton.js';
import { DiffRow } from './DiffRow.js';
import { DrawerDeleteFooter } from './DrawerDeleteFooter.js';
import { EditTextField } from './EditTextField.js';
import { ImageStrip } from './ImageStrip.js';
import { ShortcutList } from './ShortcutList.js';

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

it('keeps focus in the editor on a pointer press and formats once per activation', async () => {
  const user = userEvent.setup();
  const onPress = vi.fn();
  render(<>
    <textarea aria-label="Editor" defaultValue="Heading" />
    <FormattingButton active label="B" ariaLabel="Bold" onPress={onPress} />
  </>);
  const editor = screen.getByRole('textbox');
  const button = screen.getByRole('button', { name: 'Bold', pressed: true });
  editor.focus();
  await user.click(button);
  expect(editor).toHaveFocus();
  expect(onPress).toHaveBeenCalledOnce();
  await user.tab();
  expect(button).toHaveFocus();
  await user.keyboard('{Enter}[Space]');
  expect(onPress).toHaveBeenCalledTimes(3);
});

it('shows confirmation only after writing to the clipboard', async () => {
  vi.useFakeTimers();
  const writeText = vi.fn().mockRejectedValueOnce(new Error('Blocked')).mockResolvedValue(undefined);
  vi.stubGlobal('navigator', { clipboard: { writeText } });
  render(<CopyButton value="abc" label="Copy" title="Copy ID" copiedLabel="Done" copiedTitle="Copied" />);
  const button = screen.getByRole('button', { name: 'Copy' });
  await act(async () => { fireEvent.click(button); });
  expect(button).toHaveAccessibleName('Copy');
  await act(async () => { fireEvent.click(button); });
  expect(writeText).toHaveBeenCalledWith('abc');
  expect(button).toHaveAccessibleName('Done');
  act(() => { vi.advanceTimersByTime(1500); });
  expect(button).toHaveAccessibleName('Copy');
});

it('keeps the image index for viewing and the attachment ID for removal', () => {
  const actions = {
    onRemove: vi.fn(),
    onOpenImage: vi.fn(),
    openLabel: (name: string) => `View ${name}`,
    removeLabel: (name: string) => `Remove ${name}`,
  };
  const blob = new Blob(['image']);
  const attachments = [{ id: 'a', name: 'One', blob }, { id: 'b', name: 'Two', blob }];
  const { rerender } = render(<ImageStrip attachments={attachments} {...actions} />);
  fireEvent.click(screen.getByRole('button', { name: 'View Two' }));
  fireEvent.click(screen.getByRole('button', { name: 'Remove One' }));
  expect(actions.onOpenImage).toHaveBeenCalledWith(1);
  expect(actions.onRemove).toHaveBeenCalledWith('a');
  rerender(<ImageStrip attachments={[]} {...actions} />);
  expect(screen.queryByRole('button')).toBeNull();
});

it('accepts numeric input without losing leading zeros', () => {
  const onChange = vi.fn();
  render(<EditTextField numeric label="Number" value="" onChange={onChange} />);
  const input = screen.getByRole('textbox');
  expect(input).toHaveAttribute('inputmode', 'numeric');
  fireEvent.change(input, { target: { value: '01' } });
  expect(onChange).toHaveBeenCalledWith('01');
});

it('renders both sides of a change and delegates deletion', () => {
  const onDelete = vi.fn();
  render(
    <>
      <DiffRow row={{ left: 'Before', right: 'After', kind: 'changed' }} />
      <ShortcutList heading="Help" items={[{ keys: 'mod+s', label: 'Save' }]} />
      <DrawerDeleteFooter label="Delete" onDelete={onDelete} />
    </>,
  );
  expect(screen.getByText('Before')).toBeVisible();
  expect(screen.getByText('After')).toBeVisible();
  expect(screen.getByRole('listitem')).toHaveTextContent('Save');
  fireEvent.click(screen.getByRole('button', { name: 'Delete' }));
  expect(onDelete).toHaveBeenCalledOnce();
});
