import { render, screen } from '@testing-library/react';
import { StatusGlyph } from './StatusGlyph';

describe('StatusGlyph', () => {
  it('shows the supplied status message', () => {
    render(<StatusGlyph kind="error">failed</StatusGlyph>);
    expect(screen.getByText('failed')).toBeVisible();
  });

  it('forwards arbitrary attributes (e.g. role="alert")', () => {
    render(
      <StatusGlyph kind="error" role="alert">
        boom
      </StatusGlyph>,
    );
    expect(screen.getByRole('alert')).toHaveTextContent('boom');
  });
});
