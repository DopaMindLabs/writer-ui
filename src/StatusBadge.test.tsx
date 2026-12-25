import { render, screen } from '@testing-library/react';
import { StatusBadge } from './StatusBadge';

describe('StatusBadge', () => {
  it('hides the icon when glyph is false', () => {
    const { container } = render(
      <StatusBadge kind="info" glyph={false}>
        DRAFT
      </StatusBadge>,
    );
    expect(screen.getByText('DRAFT')).toBeVisible();
    expect(container.querySelector('svg')).not.toBeInTheDocument();
  });
});
