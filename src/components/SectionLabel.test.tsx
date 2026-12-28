import { render, screen } from '@testing-library/react';
import { SectionLabel } from './SectionLabel.js';

describe('SectionLabel', () => {
  it('preserves the heading role when used as a child', () => {
    render(
      <SectionLabel asChild>
        <h2>Account</h2>
      </SectionLabel>,
    );
    expect(screen.getByRole('heading', { name: 'Account', level: 2 })).toBeVisible();
  });
});
