import { useState } from 'react';
import userEvent from '@testing-library/user-event';
import { render, screen, waitFor } from '@testing-library/react';
import { Dialog, DialogTrigger } from '@/elements/Dialog/index.js';
import { SheetContent, type SheetContentProps } from './SheetContent.js';

it.each(['start', 'end', 'bottom'] as const)('opens at the %s, then returns focus on Escape', async (side) => {
  const user = userEvent.setup();
  render(
    <Dialog>
      <DialogTrigger>More</DialogTrigger>
      <SheetContent side={side} title="More actions"><button>Settings</button></SheetContent>
    </Dialog>,
  );
  const trigger = screen.getByRole('button', { name: 'More' });
  await user.click(trigger);
  const sheet = screen.getByRole('dialog', { name: 'More actions' });
  expect(screen.getByRole('button', { name: 'Settings' })).toHaveFocus();
  expect(sheet).toMatchSnapshot();
  await user.keyboard('{Escape}');
  expect(sheet).not.toBeInTheDocument();
  expect(trigger).toHaveFocus();
});

const DetailsButton = (props: Pick<SheetContentProps, 'onOpenAutoFocus' | 'onCloseAutoFocus'>) => {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button onClick={() => { setOpen(true); }}>Details</button>
      <Dialog open={open} onOpenChange={setOpen}>
        <SheetContent side="end" title="Details" {...props}>
          <button>Rename</button>
          <button>Save</button>
        </SheetContent>
      </Dialog>
    </>
  );
};

it('returns focus to the button that opened it without a dialog trigger', async () => {
  const user = userEvent.setup();
  render(<DetailsButton />);
  const opener = screen.getByRole('button', { name: 'Details' });
  await user.click(opener);
  await user.keyboard('{Escape}');
  expect(opener).toHaveFocus();
});

it('remembers the opener when the host sets the initial focus', async () => {
  const user = userEvent.setup();
  const onClose = vi.fn();
  render(
    <DetailsButton
      onOpenAutoFocus={(event) => {
        event.preventDefault();
        screen.getByRole('button', { name: 'Save' }).focus();
      }}
      onCloseAutoFocus={onClose}
    />,
  );
  const opener = screen.getByRole('button', { name: 'Details' });
  await user.click(opener);
  expect(screen.getByRole('button', { name: 'Save' })).toHaveFocus();
  await user.keyboard('{Escape}');
  await waitFor(() => { expect(opener).toHaveFocus(); });
  expect(onClose).toHaveBeenCalledOnce();
});

it('lets the host return focus to a different control on close', async () => {
  const user = userEvent.setup();
  const { getByText } = render(
    <>
      <button>Next section</button>
      <DetailsButton
        onCloseAutoFocus={(event) => {
          event.preventDefault();
          screen.getByText('Next section').focus();
        }}
      />
    </>,
  );
  await user.click(getByText('Details'));
  await user.keyboard('{Escape}');
  await waitFor(() => { expect(getByText('Next section')).toHaveFocus(); });
});
