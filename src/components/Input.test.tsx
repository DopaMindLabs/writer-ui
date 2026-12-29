import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Input } from './Input.js';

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

it('keeps the input ref, type and native size when the host supplies them', async () => {
  const ref = createRef<HTMLInputElement>();
  render(<Input ref={ref} aria-label="Contact" type="email" size={30} />);
  await userEvent.tab();
  expect(ref.current).toHaveFocus();
  expect(ref.current).toHaveAccessibleName('Contact');
  expect(ref.current).toHaveAttribute('type', 'email');
  expect(ref.current).toHaveAttribute('size', '30');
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
