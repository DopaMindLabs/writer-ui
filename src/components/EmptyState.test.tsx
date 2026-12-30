import { render, screen } from '@testing-library/react';
import { EmptyState } from './EmptyState.js';

describe('EmptyState', () => {
  it('renders the caption', () => {
    render(<EmptyState caption="No syncs yet." />);
    expect(screen.getByText('No syncs yet.')).toBeInTheDocument();
  });

  it('renders an optional title heading', () => {
    render(<EmptyState title="Not supported" caption="Use a Chromium browser." />);
    expect(screen.getByRole('heading', { name: 'Not supported', level: 3 })).toBeVisible();
    expect(screen.getByText('Use a Chromium browser.')).toBeInTheDocument();
  });

  it('omits the heading when no title is given', () => {
    render(<EmptyState caption="Nothing here." />);
    expect(screen.queryByRole('heading')).not.toBeInTheDocument();
  });

  it('offers a next step without a caption', () => {
    render(<EmptyState title="No PDFs yet" actions={<button>Add PDF</button>} />);
    expect(screen.getByRole('button', { name: 'Add PDF' })).toBeInTheDocument();
  });

  describe('snapshot', () => {
    it('should match the snapshot with and without a title', () => {
      const { container } = render(
        <div>
          <EmptyState caption="No syncs yet." />
          <EmptyState title="Not supported" caption="Use a Chromium browser." />
        </div>,
      );
      expect(container).toMatchSnapshot();
    });
  });
});
