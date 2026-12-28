import userEvent from '@testing-library/user-event';
import { render, screen } from '@testing-library/react';
import { InlineBanner } from './InlineBanner.js';

describe('InlineBanner', () => {
  it('announces the title and body as a status', () => {
    render(
      <InlineBanner kind="warning" title="Permission lapsed">
        Reconnect to resume syncing.
      </InlineBanner>,
    );
    expect(screen.getByRole('status')).toHaveTextContent('Permission lapsed');
    expect(screen.getByText('Reconnect to resume syncing.')).toBeInTheDocument();
  });

  it('fires onAction when the action link is clicked', async () => {
    const user = userEvent.setup();
    const onAction = vi.fn();
    render(
      <InlineBanner kind="info" action="Reconnect" onAction={onAction}>
        body
      </InlineBanner>,
    );
    await user.click(screen.getByRole('button', { name: 'Reconnect' }));
    expect(onAction).toHaveBeenCalledOnce();
  });

  it('shows a dismiss control only when dismissible', async () => {
    const user = userEvent.setup();
    const onDismiss = vi.fn();
    render(
      <InlineBanner kind="info" dismissible dismissLabel="Dismiss" onDismiss={onDismiss}>
        body
      </InlineBanner>,
    );
    await user.click(screen.getByRole('button', { name: 'Dismiss' }));
    expect(onDismiss).toHaveBeenCalledOnce();
  });

  it('omits the dismiss control by default', () => {
    render(<InlineBanner kind="info">body</InlineBanner>);
    expect(
      screen.queryByRole('button', { name: 'Dismiss' }),
    ).not.toBeInTheDocument();
  });

  it('announces a title without requiring a message', () => {
    render(<InlineBanner kind="success" title="Imported" />);
    expect(screen.getByRole('status')).toHaveTextContent('Imported');
  });

  describe('snapshot', () => {
    it('should match the snapshot across kinds, action, and dismiss states', () => {
      const { container } = render(
        <div>
          <InlineBanner kind="error" title="Sync failed">
            The remote rejected the last push.
          </InlineBanner>
          <InlineBanner kind="warning" title="Permission lapsed">
            Reconnect to resume syncing.
          </InlineBanner>
          <InlineBanner kind="success" title="Imported" />
          <InlineBanner kind="info" action="Reconnect">
            Body copy.
          </InlineBanner>
          <InlineBanner kind="info" dismissible dismissLabel="Dismiss">
            Dismissible body.
          </InlineBanner>
        </div>,
      );
      expect(container).toMatchSnapshot();
    });
  });
});
