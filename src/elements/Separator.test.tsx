import { render } from '@testing-library/react';
import { Separator } from './Separator.js';

describe('Separator', () => {
  describe('snapshot', () => {
    it('should match the snapshot across all variants', () => {
      const { container } = render(
        <div>
          <Separator data-testid="sep-snap-h" />
          <Separator data-testid="sep-snap-h-light" light />
          <Separator data-testid="sep-snap-v" orientation="vertical" />
          <Separator data-testid="sep-snap-v-light" orientation="vertical" light />
        </div>,
      );
      expect(container).toMatchSnapshot();
    });
  });
});
