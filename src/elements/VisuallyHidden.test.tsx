import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { VisuallyHidden } from './VisuallyHidden.js';

afterEach(cleanup);

describe('VisuallyHidden', () => {
  it('forwards standard span attributes such as aria-live', () => {
    render(<VisuallyHidden aria-live="polite">saving</VisuallyHidden>);
    const el = screen.getByText('saving');
    expect(el).toHaveAttribute('aria-live', 'polite');
  });

  it('matches the snapshot', () => {
    const { container } = render(<VisuallyHidden>screen-reader text</VisuallyHidden>);
    expect(container).toMatchSnapshot();
  });
});
