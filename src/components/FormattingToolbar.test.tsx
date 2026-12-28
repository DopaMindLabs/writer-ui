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
