import type { Meta, StoryObj } from '@storybook/react-vite';
import { Brush, Eraser, Search, Settings, Plus, StrokeSample, Trash2 } from './index.js';
import { Icon, IconButton } from './icon';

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

export const Buttons: Story = {
  render: () => (
    <div className="flex items-center gap-2">
      <IconButton icon={Settings} label="Settings" />
      <IconButton icon={Plus} label="Add" buttonSize="md" />
      <IconButton icon={Trash2} label="Delete" active />
    </div>
  ),
};

export const DrawingTools: Story = {
  render: () => (
    <div role="group" aria-label="Drawing tools" className="flex items-center gap-2">
      <IconButton variant="tool" icon={Brush} label="Brush" active />
      <IconButton variant="tool" icon={Eraser} label="Eraser" active={false} />
      <StrokeSample strokeWidth={2} />
      <StrokeSample strokeWidth={6} />
    </div>
  ),
};
