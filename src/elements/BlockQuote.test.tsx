import { render, screen } from '@testing-library/react';
import { BlockQuote } from './BlockQuote.js';

describe('BlockQuote', () => {
  it('renders children inside a blockquote', () => {
    render(<BlockQuote>“to be or not”</BlockQuote>);
    expect(screen.getByRole('blockquote')).toHaveTextContent('to be or not');
  });

  it('renders the cite footer when cite is provided', () => {
    render(
      <BlockQuote cite="— Hamlet">main text</BlockQuote>,
    );
    expect(screen.getByText('main text')).toBeInTheDocument();
    expect(screen.getByText('— Hamlet')).toBeInTheDocument();
  });

  it('exposes the quotation through the ref', () => {
    const ref = { current: null as HTMLQuoteElement | null };
    render(
      <BlockQuote ref={ref}>
        hi
      </BlockQuote>,
    );
    expect(ref.current).toBe(screen.getByText('hi'));
  });

  describe('snapshot', () => {
    it('should match the snapshot with and without a cite footer', () => {
      const { container } = render(
        <div>
          <BlockQuote>The unexamined life is not worth living.</BlockQuote>
          <BlockQuote cite="— Hamlet">To be, or not to be.</BlockQuote>
        </div>,
      );
      expect(container).toMatchSnapshot();
    });
  });
});
