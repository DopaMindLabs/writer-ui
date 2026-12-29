import { render, screen } from '@testing-library/react';
import { TypographyLead } from './TypographyLead.js';

describe('TypographyLead', () => {
  it('forwards ref', () => {
    const ref = { current: null as HTMLParagraphElement | null };
    render(<TypographyLead ref={ref}>Ref</TypographyLead>);
    expect(ref.current).toBe(screen.getByText('Ref'));
  });

  describe('snapshot', () => {
    it('should match the snapshot of the lead paragraph', () => {
      const { container } = render(
        <div>
          <TypographyLead>
            A lead paragraph introduces the body copy that follows.
          </TypographyLead>
        </div>,
      );
      expect(container).toMatchSnapshot();
    });
  });
});
