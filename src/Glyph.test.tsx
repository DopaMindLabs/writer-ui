import { render } from '@testing-library/react';
import { Glyph } from './Glyph';

describe('Glyph', () => {
  describe('rendering', () => {
    it('should render the given glyph node', () => {
      const { getByTestId } = render(
        <Glyph data-testid="g-text" label="More">
          ⋯
        </Glyph>,
      );
      expect(getByTestId('g-text')).toHaveTextContent('⋯');
    });

    it('should expose the label as aria-label', () => {
      const { getByTestId } = render(
        <Glyph data-testid="g-aria" label="More">
          ⋯
        </Glyph>,
      );
      expect(getByTestId('g-aria')).toHaveAttribute('aria-label', 'More');
    });

    it('should render as type=button by default', () => {
      const { getByTestId } = render(
        <Glyph data-testid="g-type" label="x">
          x
        </Glyph>,
      );
      expect(getByTestId('g-type')).toHaveAttribute('type', 'button');
    });
  });

  describe('variants', () => {
    it('omits the toggle state by default', () => {
      const { getByTestId } = render(
        <Glyph data-testid="g-off" label="x">
          x
        </Glyph>,
      );
      const el = getByTestId('g-off');
      expect(el).not.toHaveAttribute('aria-pressed');
    });

    it('announces a selected glyph as pressed', () => {
      const { getByTestId } = render(
        <Glyph data-testid="g-on" label="x" on>
          x
        </Glyph>,
      );
      const el = getByTestId('g-on');
      expect(el).toHaveAttribute('aria-pressed', 'true');
    });

    it('should apply aria-pressed=false when on=false', () => {
      const { getByTestId } = render(
        <Glyph data-testid="g-off-explicit" label="x" on={false}>
          x
        </Glyph>,
      );
      expect(getByTestId('g-off-explicit')).toHaveAttribute(
        'aria-pressed',
        'false',
      );
    });
  });
});
