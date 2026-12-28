import { render, screen } from '@testing-library/react';
import { StatusBadge } from './StatusBadge.js';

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

  describe('snapshot', () => {
    it('should match the snapshot across kinds, sizes, and glyph states', () => {
      const { container } = render(
        <div>
          <StatusBadge kind="error">ERROR</StatusBadge>
          <StatusBadge kind="warning">WARNING</StatusBadge>
          <StatusBadge kind="success">SUCCESS</StatusBadge>
          <StatusBadge kind="info">INFO</StatusBadge>
          <StatusBadge kind="info" size="md">
            MEDIUM
          </StatusBadge>
          <StatusBadge kind="info" glyph={false}>
            NO GLYPH
          </StatusBadge>
        </div>,
      );
      expect(container).toMatchSnapshot();
    });
  });
});
