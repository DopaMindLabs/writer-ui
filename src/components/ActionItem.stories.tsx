import type { Meta, StoryObj } from '@storybook/react-vite';
import { ActionItem } from './ActionItem.js';

const meta = {
  title: 'Menus/ActionItem',
  component: ActionItem,
  args: { text: 'Export…', keys: 'mod+e' },
  decorators: [
    (Story) => (
      <div className="w-64 bg-paper-2 py-2">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ActionItem>;

export default meta;
type Story = StoryObj<typeof meta>;

export const WithShortcut: Story = {};
export const WithBadge: Story = { args: { text: 'Version history', keys: undefined, badge: '12' } };
export const Plain: Story = { args: { text: 'Document settings', keys: undefined } };
