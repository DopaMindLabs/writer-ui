import { render, screen } from '@testing-library/react';
import { TypographyLabel } from './TypographyLabel.js';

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

  describe('snapshot', () => {
    it('should match the snapshot with and without asChild', () => {
      const { container } = render(
        <div>
          <TypographyLabel>Default</TypographyLabel>
          <TypographyLabel asChild>
            <h3>As child</h3>
          </TypographyLabel>
        </div>,
      );
      expect(container).toMatchSnapshot();
    });
  });
});
