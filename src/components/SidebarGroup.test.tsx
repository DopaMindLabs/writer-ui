import { useState } from 'react';
import userEvent from '@testing-library/user-event';
import { render, screen } from '@testing-library/react';
import { SidebarGroup } from './SidebarGroup.js';
import { SidebarRow } from './SidebarRow.js';

const Drafts = () => {
  const [open, setOpen] = useState(false);
  return (
    <SidebarGroup label="Drafts" count={2} open={open} onOpenChange={setOpen}>
      <SidebarRow indented label="Tollhouse" />
    </SidebarGroup>
  );
};

it('shows how many rows it holds until it opens', async () => {
  const user = userEvent.setup();
  const { container } = render(<Drafts />);
  const group = screen.getByRole('button', { name: 'Drafts 2', expanded: false });
  expect(screen.queryByRole('button', { name: 'Tollhouse' })).not.toBeInTheDocument();
  expect(container).toMatchSnapshot();

  await user.click(group);
  expect(screen.getByRole('button', { name: 'Drafts', expanded: true })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Tollhouse' })).toBeInTheDocument();
  expect(container).toMatchSnapshot();
});

it('formats a closed group count in the language selected by the host', () => {
  render(
    <SidebarGroup label="Drafts" count={12345} locale="de-DE" open={false} onOpenChange={vi.fn()}>
      <SidebarRow label="One" />
    </SidebarGroup>,
  );
  expect(screen.getByRole('button', { name: 'Drafts 12.345' })).toBeInTheDocument();
});
