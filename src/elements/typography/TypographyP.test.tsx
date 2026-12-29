import { render, screen } from '@testing-library/react';
import { TypographyP } from './TypographyP.js';

describe('TypographyP', () => {
  it('forwards ref', () => {
    const ref = { current: null as HTMLParagraphElement | null };
    render(<TypographyP ref={ref}>Ref</TypographyP>);
    expect(ref.current).toBe(screen.getByText('Ref'));
  });

  describe('snapshot', () => {
    it('should match the snapshot across all variants', () => {
      const { container } = render(
        <div>
          <TypographyP variant="body">Body</TypographyP>
          <TypographyP variant="lead">Lead</TypographyP>
          <TypographyP variant="tagline">Tagline</TypographyP>
          <TypographyP variant="description">Description</TypographyP>
          <TypographyP variant="caption">Caption</TypographyP>
          <TypographyP variant="empty">Empty</TypographyP>
          <TypographyP variant="emptyHint">Empty hint</TypographyP>
        </div>,
      );
      expect(container).toMatchSnapshot();
    });
  });
});
