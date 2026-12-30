import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { EllipsisVerticalIcon, PlusIcon } from '@/elements/icons/index.js';
import { IconButton } from './IconButton.js';
import { SidebarGroup, type SidebarGroupProps } from './SidebarGroup.js';
import { SidebarRow } from './SidebarRow.js';

const Held = ({ open: initial, ...props }: SidebarGroupProps) => {
  const [open, setOpen] = useState(initial);
  return <SidebarGroup {...props} open={open} onOpenChange={setOpen} />;
};

const meta = {
  title: 'Navigation/SidebarGroup',
  component: SidebarGroup,
  args: {
    label: 'Drafts',
    count: 2,
    open: true,
    onOpenChange: () => {},
    actions: (
      <>
        <IconButton icon={PlusIcon} label="Add to Drafts" />
        <IconButton icon={EllipsisVerticalIcon} label="Menu for Drafts" />
      </>
    ),
    children: (
      <>
        <SidebarRow indented label="The bell-keeper" meta="1,204" current />
        <SidebarRow indented label="Tollhouse" meta="618" />
      </>
    ),
  },
  decorators: [(Story) => <div className="w-56 border-l border-r border-rule bg-paper-2 py-2"><Story /></div>],
  render: (args) => <Held {...args} />,
} satisfies Meta<typeof SidebarGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Open: Story = {};
export const Closed: Story = { args: { open: false } };
