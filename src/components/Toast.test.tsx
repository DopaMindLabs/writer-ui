import userEvent from '@testing-library/user-event';
import { render, screen } from '@testing-library/react';
import { Toast } from './Toast.js';

it('announces what happened and offers a way back', async () => {
  const user = userEvent.setup();
  const onUndo = vi.fn();
  const onDismiss = vi.fn();
  render(
    <Toast
      title="Chapter 3 deleted"
      action="Undo"
      onAction={onUndo}
      dismissible
      dismissLabel="Dismiss"
      onDismiss={onDismiss}
    />,
  );
  expect(screen.getByRole('status')).toHaveTextContent('Chapter 3 deleted');
  await user.click(screen.getByRole('button', { name: 'Undo' }));
  await user.click(screen.getByRole('button', { name: 'Dismiss' }));
  expect(onUndo).toHaveBeenCalledOnce();
  expect(onDismiss).toHaveBeenCalledOnce();
});

it('matches the snapshot', () => {
  const { container } = render(<Toast kind="error" title="Export failed">The file could not be saved.</Toast>);
  expect(container).toMatchSnapshot();
});
