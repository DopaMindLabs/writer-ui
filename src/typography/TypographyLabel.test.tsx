import { render, screen } from '@testing-library/react';
import { TypographyLabel } from './TypographyLabel';

describe('TypographyLabel', () => {
  it('preserves the supplied heading level', () => {
    render(
      <TypographyLabel asChild>
        <h3>section</h3>
      </TypographyLabel>,
    );
    expect(screen.getByRole('heading', { name: 'section', level: 3 })).toBeVisible();
  });

  it('forwards ref', () => {
    const ref = { current: null as HTMLParagraphElement | null };
    render(<TypographyLabel ref={ref}>Ref</TypographyLabel>);
    expect(ref.current).toBe(screen.getByText('Ref'));
  });
});
