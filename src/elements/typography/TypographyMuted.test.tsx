import { render, screen } from '@testing-library/react';
import { TypographyMuted } from './TypographyMuted.js';

describe('TypographyMuted', () => {
  it('forwards ref', () => {
    const ref = { current: null as HTMLParagraphElement | null };
    render(<TypographyMuted ref={ref}>Ref</TypographyMuted>);
    expect(ref.current).toBe(screen.getByText('Ref'));
  });

  describe('snapshot', () => {
    it('should match the snapshot across all variants', () => {
      const { container } = render(
        <div>
          <TypographyMuted variant="default">Default</TypographyMuted>
          <TypographyMuted variant="xs">Xs</TypographyMuted>
        </div>,
      );
      expect(container).toMatchSnapshot();
    });
  });
});
