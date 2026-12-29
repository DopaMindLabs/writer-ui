import { render, screen } from '@testing-library/react';
import { TypographyH1 } from './TypographyH1.js';

describe('TypographyH1', () => {
  it('exposes the title as a level one heading', () => {
    render(<TypographyH1>Heading</TypographyH1>);
    expect(screen.getByRole('heading', { name: 'Heading', level: 1 })).toBeVisible();
  });

  it('forwards ref', () => {
    const ref = { current: null as HTMLHeadingElement | null };
    render(<TypographyH1 ref={ref}>Ref</TypographyH1>);
    expect(ref.current).toBe(screen.getByText('Ref'));
  });

  describe('snapshot', () => {
    it('should match the snapshot across all variants', () => {
      const { container } = render(
        <div>
          <TypographyH1 variant="display">Display</TypographyH1>
          <TypographyH1 variant="page">Page</TypographyH1>
          <TypographyH1 variant="section">Section</TypographyH1>
          <TypographyH1 variant="compact">Compact</TypographyH1>
          <TypographyH1 variant="simple">Simple</TypographyH1>
        </div>,
      );
      expect(container).toMatchSnapshot();
    });
  });
});
