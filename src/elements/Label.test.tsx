import { render } from '@testing-library/react';
import { Label } from './Label.js';

describe('Label', () => {
  describe('rendering', () => {
    it('should render the given text', () => {
      const { getByTestId } = render(
        <Label data-testid="lbl-text">Document name</Label>,
      );
      expect(getByTestId('lbl-text')).toHaveTextContent('Document name');
    });

    it('should forward htmlFor to the underlying label element', () => {
      const { getByTestId } = render(
        <Label data-testid="lbl-for" htmlFor="doc-name">
          Doc
        </Label>,
      );
      expect(getByTestId('lbl-for')).toHaveAttribute('for', 'doc-name');
    });
  });

  describe('snapshot', () => {
    it('should match the snapshot across all variants', () => {
      const { container } = render(
        <div>
          <Label data-testid="lbl-snap-ink">ink medium</Label>
          <Label data-testid="lbl-snap-ink2" tone="ink2" weight="regular">
            ink2 regular
          </Label>
          <Label data-testid="lbl-snap-ink3" tone="ink3">
            ink3 medium
          </Label>
        </div>,
      );
      expect(container).toMatchSnapshot();
    });
  });
});
