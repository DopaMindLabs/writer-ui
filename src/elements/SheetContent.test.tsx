import userEvent from '@testing-library/user-event';
import { render, screen } from '@testing-library/react';
import { Dialog, DialogTrigger } from '@/elements/Dialog/index.js';
import { SheetContent } from './SheetContent.js';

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
