import type { Meta, StoryObj } from '@storybook/react-vite';
import { Search } from './index.js';
import { Icon } from './icon.js';

const meta = {
  title: 'Atoms/Icon',
  component: Icon,
  parameters: { layout: 'padded' },
  args: { icon: Search, size: 'sm' },
  argTypes: {
    size: { control: 'inline-radio', options: ['xs', 'sm', 'md'] },
    strokeWidth: { control: { type: 'number', min: 1, max: 3, step: 0.25 } },
  },
} satisfies Meta<typeof Icon>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Sizes: Story = {
  render: () => (
    <div className="flex items-end gap-4">
      <Icon icon={Search} size="xs" />
      <Icon icon={Search} size="sm" />
      <Icon icon={Search} size="md" />
    </div>
  ),
};
