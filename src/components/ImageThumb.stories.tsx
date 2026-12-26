import type { Meta, StoryObj } from '@storybook/react-vite';
import { ImageThumb } from './ImageThumb';
import { samplePicture } from './samplePicture.fixture.js';

const meta = {
  title: 'Media/ImageThumb',
  component: ImageThumb,
  args: { blob: samplePicture('harbour'), name: 'harbour.png' },
  argTypes: {
    size: { control: 'inline-radio', options: ['sm', 'md'] },
  },
} satisfies Meta<typeof ImageThumb>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Medium: Story = { args: { size: 'md' } };
export const Small: Story = { args: { size: 'sm' } };
export const Removable: Story = {
  args: { size: 'md', onRemove: () => {}, removeLabel: 'Remove harbour.png' },
};
