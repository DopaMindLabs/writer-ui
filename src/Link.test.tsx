import type { ReactElement } from 'react';
import { render as renderElement } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { Link } from './Link';

const render = (element: ReactElement, { initialEntries = ['/'] } = {}) =>
  renderElement(<MemoryRouter initialEntries={initialEntries}>{element}</MemoryRouter>);

describe('Link', () => {
  it('identifies the current page among the navigation links', () => {
    const { getByRole } = render(
      <>
        <Link to="/" activeKind="primary">Home</Link>
        <Link to="/about" activeKind="primary">About</Link>
      </>,
      { initialEntries: ['/about'] },
    );
    expect(getByRole('link', { name: 'About', current: 'page' })).toHaveAttribute('href', '/about');
    expect(getByRole('link', { name: 'Home' })).not.toHaveAttribute('aria-current');
  });

  it('auto-adds target/rel for external URLs', () => {
    const { getByText } = render(
      <Link href="https://example.com">external</Link>,
    );
    const el = getByText('external');
    expect(el.getAttribute('target')).toBe('_blank');
    expect(el.getAttribute('rel')).toBe('noopener noreferrer');
  });
});
