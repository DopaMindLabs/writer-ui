import { render, screen } from '@testing-library/react';
import { TypographyH2 } from './TypographyH2';

describe('TypographyH2', () => {
  it('exposes the section as a level two heading', () => {
    render(<TypographyH2>Section</TypographyH2>);
    expect(screen.getByRole('heading', { name: 'Section', level: 2 })).toBeVisible();
  });

  it('forwards ref', () => {
    const ref = { current: null as HTMLHeadingElement | null };
    render(<TypographyH2 ref={ref}>Ref</TypographyH2>);
    expect(ref.current).toBe(screen.getByText('Ref'));
  });
});
