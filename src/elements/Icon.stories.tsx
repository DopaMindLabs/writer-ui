import type { Meta, StoryObj } from '@storybook/react-vite';
import { SearchIcon } from '@/elements/icons/index.js';
import { Icon } from './Icon.js';

const meta = {
  title: 'Atoms/Icon',
  component: Icon,
  parameters: { layout: 'padded' },
  args: { icon: SearchIcon, size: 'sm' },
  argTypes: {
    size: { control: 'inline-radio', options: ['xxs', 'xs', 'sm', 'md', 'lg'] },
    strokeWidth: { control: { type: 'number', min: 1, max: 3, step: 0.25 } },
  },
} satisfies Meta<typeof Icon>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Sizes: Story = {
  render: () => (
    <div className="flex items-end gap-4">
      <Icon icon={SearchIcon} size="xxs" />
      <Icon icon={SearchIcon} size="xs" />
      <Icon icon={SearchIcon} size="sm" />
      <Icon icon={SearchIcon} size="md" />
      <Icon icon={SearchIcon} size="lg" />
    </div>
  ),
};
