import { render, screen } from '@testing-library/react';
import { TypographyLead } from './TypographyLead';

describe('TypographyLead', () => {
  it('forwards ref', () => {
    const ref = { current: null as HTMLParagraphElement | null };
    render(<TypographyLead ref={ref}>Ref</TypographyLead>);
    expect(ref.current).toBe(screen.getByText('Ref'));
  });
});
