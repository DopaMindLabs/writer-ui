import { useState } from 'react';
import userEvent from '@testing-library/user-event';
import { render, screen, waitFor } from '@testing-library/react';
import { ConfirmDialog } from './ConfirmDialog.js';

const Harness = ({ onConfirm }: { onConfirm: () => void }) => {
  const [open, setOpen] = useState(true);
  return (
    <ConfirmDialog
      open={open}
      onOpenChange={setOpen}
      title="Delete everything?"
      description="This cannot be undone."
      confirmLabel="Delete"
      cancelLabel="Cancel"
      closeLabel="Close"
      confirmKind="dangerous"
      onConfirm={onConfirm}
    />
  );
};

describe('ConfirmDialog', () => {
  it('renders the title and description when open', () => {
    render(<Harness onConfirm={() => undefined} />);
    expect(screen.getByTestId('confirm-dialog')).toBeInTheDocument();
    expect(screen.getByText('Delete everything?')).toBeInTheDocument();
    expect(screen.getByText('This cannot be undone.')).toBeInTheDocument();
  });

  it('calls onConfirm and closes when the confirm button is clicked', async () => {
    let confirmed = 0;
    render(<Harness onConfirm={() => { confirmed += 1; }} />);
    await userEvent.click(screen.getByTestId('confirm-dialog-confirm'));
    expect(confirmed).toBe(1);
    expect(screen.queryByTestId('confirm-dialog')).not.toBeInTheDocument();
  });

  it('closes without confirming when cancel is clicked', async () => {
    let confirmed = 0;
    render(<Harness onConfirm={() => { confirmed += 1; }} />);
    await userEvent.click(screen.getByTestId('confirm-dialog-cancel'));
    expect(confirmed).toBe(0);
    expect(screen.queryByTestId('confirm-dialog')).not.toBeInTheDocument();
  });

  it.each(['Escape', 'Cancel', 'Close', 'Delete'])('starts on Cancel and restores focus after %s', async (action) => {
    const user = userEvent.setup();
    const onConfirm = vi.fn();
    const Example = () => {
      const [open, setOpen] = useState(false);
      return (
        <>
          <button onClick={() => { setOpen(true); }}>Open</button>
          <ConfirmDialog
            open={open}
            onOpenChange={setOpen}
            title="Delete section?"
            description="This cannot be undone."
            confirmKind="dangerous"
            confirmLabel="Delete"
            cancelLabel="Cancel"
            closeLabel="Close"
            onConfirm={onConfirm}
          />
        </>
      );
    };
    render(<Example />);
    const trigger = screen.getByRole('button', { name: 'Open' });
    await user.click(trigger);
    expect(screen.getByRole('button', { name: 'Cancel' })).toHaveFocus();
    if (action === 'Escape') await user.keyboard('{Escape}');
    else await user.click(screen.getByRole('button', { name: action }));
    await waitFor(() => { expect(trigger).toHaveFocus(); });
    expect(onConfirm).toHaveBeenCalledTimes(action === 'Delete' ? 1 : 0);
  });
});
