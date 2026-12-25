import { render } from '@testing-library/react';
import { Label } from './Label';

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
});
