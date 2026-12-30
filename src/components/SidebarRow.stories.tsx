import type { Meta, StoryObj } from '@storybook/react-vite';
import { Link } from '@/elements/Link.js';
import { EllipsisVerticalIcon, LibraryIcon } from '@/elements/icons/index.js';
import { IconButton } from './IconButton.js';
import { SidebarRow } from './SidebarRow.js';

const meta = {
  title: 'Navigation/SidebarRow',
  component: SidebarRow,
  args: { label: 'The bell-keeper', meta: '1,204' },
  decorators: [(Story) => <div className="w-56 border-l border-r border-rule bg-paper-2 py-2"><Story /></div>],
} satisfies Meta<typeof SidebarRow>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Rest: Story = {};
export const Current: Story = { args: { current: true } };
export const WithIcon: Story = { args: { label: 'All PDFs', icon: LibraryIcon, meta: '12' } };

/** Hover or focus the row to swap the count for its menu button. */
export const WithActions: Story = {
  args: { actions: <IconButton icon={EllipsisVerticalIcon} label="Menu for The bell-keeper" /> },
};

export const AsLink: Story = { args: { asChild: true, children: <Link to="/chapters/1" /> } };
