import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import { EllipsisVerticalIcon, PlusIcon } from '@/elements/icons/index.js';
import { IconButton } from './IconButton.js';
import { SidebarGroup, type SidebarGroupProps } from './SidebarGroup.js';
import { SidebarRow } from './SidebarRow.js';

const InteractiveGroup = ({ open: initiallyOpen, ...props }: SidebarGroupProps) => {
  const [open, setOpen] = useState(initiallyOpen);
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
  decorators: [(Story) => <div className="w-56 border-x border-rule bg-paper-2 py-2"><Story /></div>],
  render: (args) => <InteractiveGroup {...args} />,
} satisfies Meta<typeof SidebarGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Open: Story = {};
export const Closed: Story = { args: { open: false } };

const groupLabel = 'Drafts for the winter collection';
const rowLabel = 'A long walk through the harbour at night';

export const LongLabels: Story = {
  args: {
    label: groupLabel,
    children: (
      <SidebarRow
        indented
        label={rowLabel}
        meta="618"
        actions={<IconButton icon={EllipsisVerticalIcon} label="Chapter options" />}
      />
    ),
  },
  play: async ({ canvas }) => {
    for (const [label, action] of [[groupLabel, 'Add to Drafts'], [rowLabel, 'Chapter options']]) {
      const button = canvas.getByRole('button', { name: action });
      button.focus();
      await expect(button).toBeVisible();
      const text = canvas.getByText(label).getBoundingClientRect();
      const bounds = button.getBoundingClientRect();
      await expect(text.right <= bounds.left || text.left >= bounds.right).toBe(true);
    }
  },
};
