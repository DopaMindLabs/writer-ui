import userEvent from '@testing-library/user-event';
import { render, screen } from '@testing-library/react';
import { PageThumbnail } from './PageThumbnail.js';

const image = new Blob(['page'], { type: 'image/webp' });

describe('PageThumbnail', () => {
  it('exposes the page number and current page state', () => {
    render(
      <PageThumbnail
        blob={image}
        label="Page 2" pageNumber={2}
        selected
        onSelect={vi.fn()}
      />,
    );
    expect(screen.getByRole('button', { name: 'Page 2' })).toHaveAttribute('aria-current', 'page');
  });

  it('selects the page from its button', async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();
    render(
      <PageThumbnail
        blob={image}
        label="Page 1" pageNumber={1}
        selected={false}
        onSelect={onSelect}
      />,
    );
    await user.click(screen.getByRole('button', { name: 'Page 1' }));
    expect(onSelect).toHaveBeenCalledOnce();
  });
});
