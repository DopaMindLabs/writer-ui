import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '@/components/Button.js';
import { SidebarRow } from '@/components/SidebarRow.js';
import { Dialog, DialogTrigger } from '@/elements/Dialog/index.js';
import { SheetContent } from './SheetContent.js';

const meta = {
  title: 'Overlays/SheetContent',
  component: SheetContent,
  args: {
    side: 'bottom',
    title: 'More',
    children: (
      <div className="w-full py-3">
        <SidebarRow label="Media library" />
        <SidebarRow label="Settings" />
      </div>
    ),
  },
  argTypes: { side: { control: 'inline-radio', options: ['start', 'end', 'bottom'] } },
  render: (args) => (
    <Dialog>
      <DialogTrigger asChild><Button kind="secondary">Open</Button></DialogTrigger>
      <SheetContent {...args} />
    </Dialog>
  ),
} satisfies Meta<typeof SheetContent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Bottom: Story = {};
export const Start: Story = { args: { side: 'start', title: 'Navigation' } };
export const End: Story = { args: { side: 'end', title: 'Details' } };
