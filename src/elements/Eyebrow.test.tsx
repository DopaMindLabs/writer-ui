import { render, screen } from '@testing-library/react';
import { Eyebrow } from './Eyebrow.js';

describe('Eyebrow', () => {
  it('preserves the table header when used as a child', () => {
    render(
      <table>
        <thead>
          <tr>
            <Eyebrow asChild tone="ink3">
              <th>when</th>
            </Eyebrow>
          </tr>
        </thead>
      </table>,
    );
    expect(screen.getByRole('columnheader', { name: 'when' })).toBeVisible();
  });

  it('renders each tone', () => {
    const { container } = render(
      <div>
        <Eyebrow>filed · serial fiction</Eyebrow>
        <Eyebrow>ch. 7 of 14</Eyebrow>
        <Eyebrow tone="ink2">
          micro-meta
        </Eyebrow>
        <Eyebrow tone="ink4">faint count</Eyebrow>
      </div>,
    );
    expect(container).toMatchSnapshot();
  });
});
