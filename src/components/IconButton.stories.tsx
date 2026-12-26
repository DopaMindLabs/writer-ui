import type { Meta, StoryObj } from '@storybook/react-vite';
import { Brush, Eraser, Plus, Settings, StrokeSample, Trash2 } from '../icons/index.js';
import { IconButton } from './IconButton.js';

const meta = {
  title: 'Atoms/IconButton',
  component: IconButton,
  parameters: { layout: 'padded' },
} satisfies Meta<typeof IconButton>;

export default meta;
type Story = StoryObj<typeof IconButton>;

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
