import { createRef } from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it, vi } from 'vitest';
import { BoldIcon } from '@/elements/icons/index.js';
import { FormattingToolbar } from './FormattingToolbar.js';

it('keeps focus on pointer activation and also supports the keyboard', async () => {
  const ref = createRef<HTMLDivElement>();
  const onBold = vi.fn();
  const onQuote = vi.fn();
  const user = userEvent.setup();
  render(
    <FormattingToolbar
      ref={ref}
      label="Format"
      groups={[
        [{ icon: BoldIcon, ariaLabel: 'Bold', active: true, onPress: onBold }],
        [{ label: '“', ariaLabel: 'Quote', onPress: onQuote }],
      ]}
    />,
  );
  expect(ref.current).toBe(screen.getByRole('toolbar', { name: 'Format' }));
  const bold = screen.getByRole('button', { name: 'Bold', pressed: true });
  expect(bold.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
  expect(fireEvent.mouseDown(bold)).toBe(false);
  fireEvent.click(bold, { detail: 1 });
  expect(onBold).toHaveBeenCalledOnce();
  screen.getByRole('button', { name: 'Quote' }).focus();
  await user.keyboard('{Enter}');
  expect(onQuote).toHaveBeenCalledOnce();
});

it('offers one tab stop and moves between groups without applying a format', async () => {
  const user = userEvent.setup();
  const onPress = vi.fn();
  render(
    <>
      <FormattingToolbar
        label="Format"
        groups={[
          [{ icon: BoldIcon, ariaLabel: 'Bold', active: false, onPress }],
          [{ label: 'Comment', ariaLabel: 'Comment', onPress }],
        ]}
      />
      <button>Next</button>
    </>,
  );
  const bold = screen.getByRole('button', { name: 'Bold' });
  const comment = screen.getByRole('button', { name: 'Comment' });
  expect(comment).not.toHaveAttribute('aria-pressed');
  await user.tab();
  expect(bold).toHaveFocus();
  await user.keyboard('{ArrowRight}');
  expect(comment).toHaveFocus();
  await user.keyboard('{Home}');
  expect(bold).toHaveFocus();
  await user.keyboard('{ArrowLeft}');
  expect(comment).toHaveFocus();
  await user.tab();
  expect(screen.getByRole('button', { name: 'Next' })).toHaveFocus();
  await user.tab({ shift: true });
  expect(comment).toHaveFocus();
  expect(onPress).not.toHaveBeenCalled();
});

it('follows right-to-left reading order when moving between actions', async () => {
  const user = userEvent.setup();
  const onPress = vi.fn();
  render(
    <FormattingToolbar
      dir="rtl"
      label="Format"
      groups={[[
        { label: 'One', ariaLabel: 'One', onPress },
        { label: 'Two', ariaLabel: 'Two', onPress },
        { label: 'Three', ariaLabel: 'Three', onPress },
      ]]}
    />,
  );
  await user.tab();
  await user.keyboard('{ArrowLeft}');
  expect(screen.getByRole('toolbar')).toHaveAttribute('dir', 'rtl');
  expect(screen.getByRole('button', { name: 'Two' })).toHaveFocus();
  expect(onPress).not.toHaveBeenCalled();
});

it('preserves the editor selection on a press between toolbar buttons', async () => {
  const user = userEvent.setup();
  render(
    <>
      <input aria-label="Editor" defaultValue="Selected words" />
      <FormattingToolbar
        label="Format"
        groups={[[{ label: 'Bold', ariaLabel: 'Bold', onPress: vi.fn() }]]}
      />
    </>,
  );
  const editor = screen.getByRole<HTMLInputElement>('textbox');
  editor.focus();
  editor.select();
  await user.click(screen.getByRole('toolbar'));
  expect(editor).toHaveFocus();
  expect(editor.selectionStart).toBe(0);
  expect(editor.selectionEnd).toBe(editor.value.length);
});
