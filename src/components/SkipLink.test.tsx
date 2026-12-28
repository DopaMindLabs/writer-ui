import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { SkipLink } from './SkipLink.js';

afterEach(cleanup);

describe('SkipLink', () => {
  it('links to the default main landmark', () => {
    render(<SkipLink>Skip to content</SkipLink>);
    const link = screen.getByRole('link', { name: 'Skip to content' });
    expect(link).toHaveAttribute('href', '#main-content');
  });

  it('targets a custom id and label', () => {
    render(<SkipLink targetId="editor">Skip to editor</SkipLink>);
    const link = screen.getByRole('link', { name: 'Skip to editor' });
    expect(link).toHaveAttribute('href', '#editor');
  });

  it('matches the snapshot', () => {
    const { container } = render(<SkipLink>Skip to content</SkipLink>);
    expect(container).toMatchSnapshot();
  });
});
