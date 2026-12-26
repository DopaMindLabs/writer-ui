import type { Meta, StoryObj } from '@storybook/react-vite';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/Dialog/index.js';
import { SheetMenuGroup } from './SheetMenuGroup.js';
import { SheetMenuLink } from './SheetMenuLink.js';

const meta = {
  title: 'Menus/SheetMenuGroup',
  component: SheetMenuGroup,
  // The menu opens by itself, which would cover the docs page.
  tags: ['!autodocs'],
  args: { label: 'This space', children: null },
} satisfies Meta<typeof SheetMenuGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const OpenMenu: Story = {
  render: () => (
    <Dialog defaultOpen>
      <DialogContent closeLabel="Close" className="max-w-sm">
        <DialogTitle>More</DialogTitle>
        <DialogDescription className="sr-only">Places to go</DialogDescription>
        <div>
          <SheetMenuGroup label="This space">
            <SheetMenuLink to="/" label="Citations" />
            <SheetMenuLink to="/" label="Version history" />
          </SheetMenuGroup>
          <SheetMenuGroup label="App">
            <SheetMenuLink to="/" label="Settings" />
            <SheetMenuLink href="https://example.com" label="Send feedback" />
          </SheetMenuGroup>
        </div>
      </DialogContent>
    </Dialog>
  ),
};
