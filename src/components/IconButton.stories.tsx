import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  BrushIcon,
  DeleteIcon,
  EraserIcon,
  PlusIcon,
  SettingsIcon,
  StrokeSampleIcon,
} from '@/elements/icons/index.js';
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
      <IconButton icon={SettingsIcon} label="Settings" />
      <IconButton icon={PlusIcon} label="Add" buttonSize="md" />
      <IconButton icon={DeleteIcon} label="Delete" active />
    </div>
  ),
};

export const DrawingTools: Story = {
  render: () => (
    <div role="group" aria-label="Drawing tools" className="flex items-center gap-2">
      <IconButton variant="tool" icon={BrushIcon} label="Brush" active />
      <IconButton variant="tool" icon={EraserIcon} label="Eraser" active={false} />
      <StrokeSampleIcon strokeWidth={2} />
      <StrokeSampleIcon strokeWidth={6} />
    </div>
  ),
};
