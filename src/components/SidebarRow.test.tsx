import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { render, screen } from '@testing-library/react';
import { Link } from '@/elements/Link.js';
import { EllipsisVerticalIcon } from '@/elements/icons/index.js';
import { IconButton } from './IconButton.js';
import { SidebarRow } from './SidebarRow.js';

it('opens the row and its menu separately', async () => {
  const user = userEvent.setup();
  const onOpen = vi.fn();
  const onMenu = vi.fn();
  const { container } = render(
    <SidebarRow
      label="Chapter 1"
      meta="618"
      current
      onClick={onOpen}
      actions={<IconButton icon={EllipsisVerticalIcon} label="Menu for Chapter 1" onClick={onMenu} />}
    />,
  );
  const row = screen.getByRole('button', { name: 'Chapter 1 618' });
  expect(row).toHaveAttribute('aria-current', 'page');
  await user.click(screen.getByRole('button', { name: 'Menu for Chapter 1' }));
  expect(onMenu).toHaveBeenCalledOnce();
  expect(onOpen).not.toHaveBeenCalled();
  await user.click(row);
  expect(onOpen).toHaveBeenCalledOnce();
  expect(container).toMatchSnapshot();
});

it('fills a link with the row', () => {
  render(
    <MemoryRouter>
      <SidebarRow asChild label="Chapter 1" meta="618" current><Link to="/chapters/1" /></SidebarRow>
    </MemoryRouter>,
  );
  const link = screen.getByRole('link', { name: 'Chapter 1 618' });
  expect(link).toHaveAttribute('href', '/chapters/1');
  expect(link).toHaveAttribute('aria-current', 'page');
});

it('respects a link’s own accessible name when the row also shows a count', () => {
  render(
    <MemoryRouter>
      <SidebarRow asChild label="Chapter 1" meta="618">
        <Link to="/chapters/1" aria-label="Chapter 1, 618 words" />
      </SidebarRow>
    </MemoryRouter>,
  );
  expect(screen.getByRole('link')).toHaveAccessibleName('Chapter 1, 618 words');
});
