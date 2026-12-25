import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { ReaderPanel } from './ReaderPanel.js';

describe('ReaderPanel', () => {
  it('renders the title, count and body', () => {
    render(
      <ReaderPanel testId="pdf-reader-panel" title="Highlights & notes" count={3}>
        <p>body</p>
      </ReaderPanel>,
    );
    const panel = screen.getByTestId('pdf-reader-panel');
    expect(panel).toHaveAttribute('aria-label', 'Highlights & notes');
    expect(panel).toHaveTextContent('Highlights & notes');
    expect(panel).toHaveTextContent('3');
    expect(screen.getByText('body')).toBeInTheDocument();
  });

  it('omits the count when it is not supplied', () => {
    render(
      <ReaderPanel testId="pdf-reader-panel" title="Document info">
        <p>rows</p>
      </ReaderPanel>,
    );
    expect(screen.getByTestId('pdf-reader-panel')).toHaveTextContent('Document info');
    expect(screen.queryByText('0')).not.toBeInTheDocument();
  });

  it('renders a footer slot when given', () => {
    render(
      <ReaderPanel testId="pdf-reader-panel" title="Highlights & notes" footerSlot={<button>add</button>}>
        <p>body</p>
      </ReaderPanel>,
    );
    expect(screen.getByRole('button', { name: 'add' })).toBeInTheDocument();
  });
});
