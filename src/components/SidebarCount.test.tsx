import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { SidebarCount } from './SidebarCount.js';

it('aligns the empty, marked and plain counts and preserves the accessible label', () => {
  render(<>
    <SidebarCount count={0} />
    <SidebarCount count={4} marked />
    <SidebarCount count={1234} aria-label="Page count" />
  </>);
  expect(screen.getByText('◌')).toHaveClass('min-w-3');
  expect(screen.getByText('4◦')).toHaveClass('min-w-3');
  expect(screen.getByLabelText('Page count')).toHaveTextContent((1234).toLocaleString());
});

it('uses the host locale when grouping digits', () => {
  render(<SidebarCount count={12345} locale="de-DE" marked />);
  expect(screen.getByText('12.345◦')).toBeInTheDocument();
});
