import { render, screen } from '@testing-library/react';
import { TypographyP } from './TypographyP';

describe('TypographyP', () => {
  it('forwards ref', () => {
    const ref = { current: null as HTMLParagraphElement | null };
    render(<TypographyP ref={ref}>Ref</TypographyP>);
    expect(ref.current).toBe(screen.getByText('Ref'));
  });
});
