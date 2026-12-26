import type { Meta, StoryObj } from '@storybook/react-vite';
import { ImageStrip } from './ImageStrip.js';
import { samplePicture } from './samplePicture.fixture.js';

const ATTACHMENTS = ['harbour', 'bell tower', 'square'].map((name) => ({
  id: name,
  name,
  blob: samplePicture(name),
}));

const meta = {
  title: 'Media/ImageStrip',
  component: ImageStrip,
  args: {
    attachments: ATTACHMENTS,
    onRemove: () => {},
    onOpenImage: () => {},
    openLabel: (name) => `View ${name}`,
    removeLabel: (name) => `Remove ${name}`,
  },
} satisfies Meta<typeof ImageStrip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Wrapped: Story = {
  render: (args) => (
    <div className="w-32">
      <ImageStrip {...args} />
    </div>
  ),
};
