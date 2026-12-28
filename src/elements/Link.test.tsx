import type { ReactElement } from 'react';
import { render as renderElement } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, useLocation } from 'react-router-dom';
import { Link } from './Link.js';

const render = (element: ReactElement, { initialEntries = ['/'] } = {}) =>
  renderElement(<MemoryRouter initialEntries={initialEntries}>{element}</MemoryRouter>);

const Location = () => <output>{useLocation().pathname}</output>;

describe('Link', () => {
  it('keeps unavailable links focusable without running an action or navigating', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    const { getByRole } = render(<>
      <Link aria-disabled to="/settings" onClick={onClick}>Settings</Link>
      <Link aria-disabled="true" href="#help" onClick={onClick}>Help</Link>
      <Location />
    </>);

    for (const name of ['Settings', 'Help']) {
      const link = getByRole('link', { name });
      await user.tab();
      expect(link).toHaveFocus();
      await user.keyboard('{Enter}');
      await user.click(link);
    }
    expect(onClick).not.toHaveBeenCalled();
    expect(getByRole('status')).toHaveTextContent(/^\/$/);
    expect(window.location.hash).toBe('');
  });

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

  it('renders internal and external variants', () => {
    const { container } = render(
      <div>
        <Link to="/">internal default unstyled</Link>
        <Link to="/space" kind="primary" size="md">
          internal primary
        </Link>
        <Link to="/about" kind="ghost">
          internal ghost
        </Link>
        <Link href="https://example.com" kind="secondary">
          external secondary
        </Link>
        <Link href="mailto:hi@example.com">mailto unstyled</Link>
      </div>,
    );
    expect(container).toMatchSnapshot();
  });
});
