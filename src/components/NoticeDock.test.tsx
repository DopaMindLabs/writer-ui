import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { NoticeDock } from './NoticeDock.js';

describe('NoticeDock', () => {
  it('holds what it is given', () => {
    render(
      <NoticeDock>
        <p>Something to say</p>
      </NoticeDock>,
    );

    expect(screen.getByText('Something to say')).toBeInTheDocument();
  });

  it('lets the user act on a notice', async () => {
    const user = userEvent.setup();
    const onNotice = vi.fn();
    render(
      <NoticeDock>
        <button type="button" onClick={onNotice}>
          Act
        </button>
      </NoticeDock>,
    );

    await user.click(screen.getByRole('button', { name: 'Act' }));

    expect(onNotice).toHaveBeenCalledOnce();
  });

  it('takes no focus of its own', () => {
    render(<NoticeDock>notice</NoticeDock>);

    expect(screen.getByTestId('notice-dock')).not.toHaveAttribute('tabindex');
    expect(document.activeElement).toBe(document.body);
  });
});
