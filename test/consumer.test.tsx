import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { Button } from '@dopamindlabs/writer-ui/Button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from '@dopamindlabs/writer-ui/dialog';
import { TextArea } from '@dopamindlabs/writer-ui/TextArea';
import { TextField } from '@dopamindlabs/writer-ui/TextField';
import { SearchField } from '@dopamindlabs/writer-ui/SearchField';

it('composes a keyboard-operable search dialog using only the public package', async () => {
  const user = userEvent.setup();
  const input = createRef<HTMLInputElement>();
  render(
    <Dialog>
      <DialogTrigger asChild>
        <Button>Find</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogTitle>Search</DialogTitle>
        <DialogDescription>Enter a title</DialogDescription>
        <SearchField ref={input} aria-label="Title" />
      </DialogContent>
    </Dialog>,
  );

  const trigger = screen.getByRole('button', { name: 'Find' });
  await user.tab();
  expect(trigger).toHaveFocus();
  await user.keyboard('{Enter}');
  expect(await screen.findByRole('dialog', { name: 'Search' })).toHaveAccessibleDescription(
    'Enter a title',
  );
  expect(input.current).toBe(screen.getByRole('searchbox', { name: 'Title' }));
  expect(input.current).toHaveFocus();
  await user.keyboard('{Escape}');
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  expect(trigger).toHaveFocus();
});

it('keeps the shared focus indicator available when tabbing through invalid fields', async () => {
  const user = userEvent.setup();
  render(
    <>
      <TextField aria-label="Title" error />
      <TextArea aria-label="Abstract" error />
    </>,
  );

  for (const name of ['Title', 'Abstract']) {
    await user.tab();
    const field = screen.getByRole('textbox', { name });
    expect(field).toHaveFocus();
    expect(field).toHaveAttribute('aria-invalid', 'true');
    expect(field).not.toHaveClass('outline-none');
  }
});
