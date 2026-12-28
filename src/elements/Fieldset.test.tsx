import { render, screen, within } from '@testing-library/react';
import { Fieldset } from './Fieldset.js';
import { FormRow } from '@/components/FormRow.js';
import { TextField } from '@/components/TextField.js';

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

describe('Fieldset', () => {
  describe('snapshot', () => {
    it('should match the snapshot with and without rows', () => {
      const { container } = render(
        <div>
          <Fieldset data-testid="fs-snap-empty" label="empty">
            <div />
          </Fieldset>
          <Fieldset data-testid="fs-snap-rows" label="rows">
            <FormRow data-testid="fs-snap-rows-row" label="Name">
              <TextField />
            </FormRow>
          </Fieldset>
        </div>,
      );
      expect(container).toMatchSnapshot();
    });
  });
});
