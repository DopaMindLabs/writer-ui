import { render, screen } from '@testing-library/react';
import { Eyebrow } from './Eyebrow';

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
});
