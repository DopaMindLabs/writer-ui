import { render, screen } from '@testing-library/react';
import { StatusGlyph } from './StatusGlyph.js';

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

  describe('snapshot', () => {
    it('should match the snapshot across kinds and sizes', () => {
      const { container } = render(
        <div>
          <StatusGlyph kind="error">failed</StatusGlyph>
          <StatusGlyph kind="warning">warning</StatusGlyph>
          <StatusGlyph kind="success">saved</StatusGlyph>
          <StatusGlyph kind="info">noticed</StatusGlyph>
          <StatusGlyph kind="info" size="label">
            sans label
          </StatusGlyph>
        </div>,
      );
      expect(container).toMatchSnapshot();
    });
  });
});
