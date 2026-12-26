import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from './Button.js';
import { MenuDivider } from './MenuDivider.js';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/Popover/index.js';
import { PopoverMenuItem } from './PopoverMenuItem.js';

const meta = {
  title: 'Menus/PopoverMenuItem',
  component: PopoverMenuItem,
  // The menu opens by itself, which would cover the docs page.
  tags: ['!autodocs'],
  parameters: { layout: 'padded' },
  args: { children: 'Rename' },
} satisfies Meta<typeof PopoverMenuItem>;

export default meta;
type Story = StoryObj<typeof meta>;

/** A section menu, open. */
export const OpenMenu: Story = {
  render: () => (
    <Popover defaultOpen>
      <PopoverTrigger asChild>
        <Button kind="secondary" size="sm">Section menu</Button>
      </PopoverTrigger>
      <PopoverContent className="w-56 py-1.5">
        <PopoverMenuItem kbd="N">New document</PopoverMenuItem>
        <PopoverMenuItem badge={3}>Notes</PopoverMenuItem>
        <MenuDivider />
        <PopoverMenuItem>Rename</PopoverMenuItem>
        <PopoverMenuItem href="/">Open in split</PopoverMenuItem>
        <PopoverMenuItem muted>Help</PopoverMenuItem>
        <PopoverMenuItem disabled>Move down</PopoverMenuItem>
        <MenuDivider />
        <PopoverMenuItem danger>Delete section…</PopoverMenuItem>
      </PopoverContent>
    </Popover>
  ),
};
