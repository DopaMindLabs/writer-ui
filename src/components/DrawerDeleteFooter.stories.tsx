import type { Meta, StoryObj } from '@storybook/react-vite';
import { DrawerDeleteFooter } from './DrawerDeleteFooter.js';

const meta = {
  title: 'Layout/DrawerDeleteFooter',
  component: DrawerDeleteFooter,
  args: { label: 'Delete note', onDelete: () => {} },
  decorators: [
    (Story) => (
      <div className="flex h-56 w-80 flex-col border border-rule bg-paper">
        <p className="flex-1 p-5 text-body text-ink-2">Mira Voss, bell-keeper since her mother.</p>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof DrawerDeleteFooter>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
