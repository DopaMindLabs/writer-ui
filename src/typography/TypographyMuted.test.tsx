import { render, screen } from '@testing-library/react';
import { TypographyMuted } from './TypographyMuted';

describe('TypographyMuted', () => {
  it('forwards ref', () => {
    const ref = { current: null as HTMLParagraphElement | null };
    render(<TypographyMuted ref={ref}>Ref</TypographyMuted>);
    expect(ref.current).toBe(screen.getByText('Ref'));
  });
});
