import { render, screen, within } from '@testing-library/react';
import { Fieldset } from './Fieldset';

it('groups related fields under an accessible name', () => {
  render(
    <Fieldset label="Account">
      <input aria-label="Name" />
      <input type="email" aria-label="Email" />
    </Fieldset>,
  );
  const group = within(screen.getByRole('group', { name: 'Account' }));
  expect(group.getByRole('textbox', { name: 'Name' })).toBeVisible();
  expect(group.getByRole('textbox', { name: 'Email' })).toBeVisible();
});
