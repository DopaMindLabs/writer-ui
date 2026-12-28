import userEvent from '@testing-library/user-event';
import { render, screen } from '@testing-library/react';
import { ImageThumb } from './ImageThumb.js';

const makeBlob = (): Blob => new Blob(['x'], { type: 'image/png' });

describe('ImageThumb', () => {
  it('renders an image with the name as alt text', () => {
    render(<ImageThumb blob={makeBlob()} name="diagram.png" />);
    const img = screen.getByRole('img', { name: 'diagram.png' });
    expect(img).toBeInTheDocument();
    expect(img).toHaveAttribute('src', expect.stringContaining('blob:'));
  });

  it('omits the remove control unless onRemove is provided', () => {
    render(<ImageThumb blob={makeBlob()} name="a.png" />);
    expect(
      screen.queryByRole('button', { name: /Remove/ }),
    ).not.toBeInTheDocument();
  });

  it('fires onRemove when the remove control is clicked', async () => {
    const user = userEvent.setup();
    const onRemove = vi.fn();
    render(<ImageThumb blob={makeBlob()} name="a.png" onRemove={onRemove} removeLabel="Remove a.png" />);
    await user.click(screen.getByRole('button', { name: 'Remove a.png' }));
    expect(onRemove).toHaveBeenCalledOnce();
  });

  it('does not make the image clickable unless onOpen is provided', () => {
    render(<ImageThumb blob={makeBlob()} name="a.png" />);
    expect(
      screen.queryByRole('button', { name: /View/ }),
    ).not.toBeInTheDocument();
  });

  it('fires onOpen when the image button is clicked', async () => {
    const user = userEvent.setup();
    const onOpen = vi.fn();
    render(<ImageThumb blob={makeBlob()} name="a.png" onOpen={onOpen} openLabel="View a.png" />);
    await user.click(screen.getByRole('button', { name: 'View a.png' }));
    expect(onOpen).toHaveBeenCalledOnce();
  });
});
