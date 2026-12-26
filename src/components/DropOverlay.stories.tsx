import type { Meta, StoryObj } from '@storybook/react-vite';
import { DropOverlay } from './DropOverlay.js';

const meta = {
  tags: ['!autodocs'],
  title: 'Media/DropOverlay',
  component: DropOverlay,
  args: { label: 'Drop files here' },
  parameters: { layout: 'fullscreen' },
  decorators: [
    (Story) => (
      <div className="relative h-64 w-full bg-paper">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof DropOverlay>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Dragging: Story = {};
