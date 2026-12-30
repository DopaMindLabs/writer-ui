import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { SearchField } from './SearchField.js';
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

it('names the search field independently of its clear button and preserves the existing description', async () => {
  const user = userEvent.setup();
  render(
    <>
      <p id="hint">Include the subtitle.</p>
      <LabelledField label="Title" error="Enter a longer title.">
        <SearchField id="title" defaultValue="A" clearLabel="Clear search" aria-describedby="hint" />
      </LabelledField>
    </>,
  );

  const input = screen.getByRole('searchbox', { name: 'Title' });
  expect(screen.getByText('Title')).toHaveAttribute('for', 'title');
  expect(input).toHaveAttribute('id', 'title');
  expect(input).toHaveAccessibleDescription('Include the subtitle. Enter a longer title.');
  expect(input).toBeInvalid();
  await user.click(screen.getByText('Title'));
  expect(input).toHaveFocus();
  await user.click(screen.getByRole('button', { name: 'Clear search' }));
  expect(input).toHaveAccessibleName('Title');
  expect(input).toHaveValue('');
});
