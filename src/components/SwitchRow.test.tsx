import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { SwitchRow } from './SwitchRow.js';

it('toggles from the labelled row and respects disabled state', async () => {
  const onChange = vi.fn();
  const view = render(<SwitchRow label="Guides" checked={false} onChange={onChange} />);
  const row = screen.getByRole('switch', { name: 'Guides', checked: false });
  row.focus();
  await userEvent.keyboard(' ');
  expect(onChange).toHaveBeenCalledWith(true);
  view.rerender(<SwitchRow label="Guides" checked disabled onChange={onChange} />);
  expect(row).toBeChecked();
  await userEvent.click(row);
  expect(onChange).toHaveBeenCalledTimes(1);
});

it('can describe the action without repeating it in each visible tool name', () => {
  render(<SwitchRow label="Highlight" aria-label="Show Highlight" checked onChange={vi.fn()} />);
  const row = screen.getByRole('switch', { name: 'Show Highlight', checked: true });
  expect(row).toHaveTextContent(/^Highlight$/);
});
