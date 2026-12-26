import { createRef } from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import { InlineRenameField } from './InlineRenameField.js';
import { SidebarAddButton } from './SidebarAddButton.js';
import { SidebarInput } from './SidebarInput.js';
import { SidebarEmpty } from './SidebarEmpty.js';

it.each(['heading', 'item'] as const)('associates the %s rename error with its input', (variant) => {
  const events = { onChange: vi.fn(), onCommit: vi.fn(), onKeyDown: vi.fn() };
  render(<InlineRenameField label="Rename" value="Old" error="Name taken" variant={variant} {...events} />);
  const field = screen.getByRole('textbox', { name: 'Rename' });
  expect(field).toHaveFocus();
  expect(field).toBeInvalid();
  expect(field).toHaveAccessibleDescription('Name taken');
  fireEvent.change(field, { target: { value: 'New' } });
  fireEvent.keyDown(field, { key: 'Enter' });
  fireEvent.blur(field);
  expect(events.onChange).toHaveBeenCalledWith('New');
  expect(events.onKeyDown).toHaveBeenCalledOnce();
  expect(events.onCommit).toHaveBeenCalledOnce();
});

it('forwards focus and editing events to the sidebar owner', () => {
  const ref = createRef<HTMLInputElement>();
  const onClick = vi.fn();
  const events = { onChange: vi.fn(), onBlur: vi.fn(), onKeyDown: vi.fn() };
  render(
    <>
      <SidebarEmpty label="Empty" />
      <SidebarAddButton label="Add" ariaLabel="Add item" onClick={onClick} />
      <SidebarInput ref={ref} value="" label="Item" placeholder="Untitled" indented {...events} />
    </>,
  );
  expect(screen.getByText('Empty')).toBeVisible();
  fireEvent.click(screen.getByRole('button', { name: 'Add item' }));
  expect(onClick).toHaveBeenCalledOnce();
  const field = screen.getByRole('textbox', { name: 'Item' });
  expect(ref.current).toBe(field);
  fireEvent.change(field, { target: { value: 'Draft' } });
  fireEvent.keyDown(field, { key: 'Escape' });
  fireEvent.blur(field);
  expect(events.onChange).toHaveBeenCalledWith('Draft');
  expect(events.onKeyDown).toHaveBeenCalledOnce();
  expect(events.onBlur).toHaveBeenCalledOnce();
});
