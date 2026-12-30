import { render, screen } from '@testing-library/react';
import { LabelledField } from './LabelledField.js';
import { TextField } from './TextField.js';

it('names its field and connects the error to it', () => {
  const { container } = render(
    <LabelledField label="Year" error="Use four digits."><TextField error defaultValue="19" /></LabelledField>,
  );
  const field = screen.getByRole('textbox', { name: 'Year' });
  expect(field).toHaveAccessibleDescription('Use four digits.');
  expect(screen.getByRole('alert')).toHaveTextContent('Use four digits.');
  expect(container).toMatchSnapshot();
});
