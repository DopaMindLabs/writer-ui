import type { Meta, StoryObj } from '@storybook/react-vite';
import { ShortcutList } from './ShortcutList.js';

const meta = {
  title: 'Settings/ShortcutList',
  component: ShortcutList,
  args: {
    heading: 'Writing',
    items: [
      { keys: 'mod+s', label: 'Save version' },
      { keys: 'mod+k', label: 'Search' },
      { keys: 'mod+shift+m', label: 'Add comment' },
      { keys: '?', label: 'Help' },
    ],
  },
  decorators: [
    (Story) => (
      <div className="w-80">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ShortcutList>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
