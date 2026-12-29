import type { Meta, StoryObj } from '@storybook/react-vite';
import { SidebarEmpty } from './SidebarEmpty.js';

const meta = {
  title: 'Navigation/SidebarEmpty',
  component: SidebarEmpty,
  args: { label: 'Nothing here yet.' },
  decorators: [
    (Story) => (
      <div className="w-56 border-r border-rule bg-paper-2 py-3">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof SidebarEmpty>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Indented: Story = { args: { indented: true } };
