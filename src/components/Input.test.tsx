import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Input } from './Input';

it('accepts edits in an enabled field and ignores typing in a disabled one', async () => {
  const user = userEvent.setup();
  render(<>
    <Input aria-label="Title" />
    <Input aria-label="Author" disabled defaultValue="Alex" />
  </>);
  const title = screen.getByRole('textbox', { name: 'Title' });
  const author = screen.getByRole('textbox', { name: 'Author' });
  await user.type(title, 'Notes');
  await user.type(author, 'Sam');
  expect(title).toHaveValue('Notes');
  expect(author).toHaveValue('Alex');
});

describe('Input', () => {
  it('renders default, placeholder, and disabled variants', () => {
    const { container } = render(
      <div>
        <Input />
        <Input placeholder="enter text…" />
        <Input disabled defaultValue="readonly" />
      </div>,
    );
    expect(container).toMatchSnapshot();
  });
});
