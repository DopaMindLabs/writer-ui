import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { ImageLightbox, type LightboxImage } from './ImageLightbox.js';
import { Button } from './Button.js';
import { sampleImage } from './sampleImage.fixture.js';

const IMAGES: LightboxImage[] = ['harbour', 'bell tower', 'market square'].map((name) => ({
  blob: sampleImage(name),
  name: `${name}.png`,
}));

const LABELS = {
  description: 'Full-size picture',
  closeLabel: 'Close picture',
  previousLabel: 'Previous picture',
  nextLabel: 'Next picture',
};

const meta = {
  tags: ['!autodocs'],
  title: 'Media/ImageLightbox',
  component: ImageLightbox,
  args: {
    ...LABELS,
    images: [],
    index: 0,
    open: false,
    onOpenChange: () => undefined,
  },
} satisfies Meta<typeof ImageLightbox>;

export default meta;
type Story = StoryObj<typeof meta>;

const Demo = ({ count, startOpen = false }: { count: number; startOpen?: boolean }) => {
  const [index, setIndex] = useState<number | null>(startOpen ? 0 : null);
  const images = IMAGES.slice(0, count);
  return (
    <>
      <Button onClick={() => { setIndex(0); }}>Open viewer</Button>
      <ImageLightbox
        {...LABELS}
        images={images}
        index={index ?? 0}
        open={index !== null}
        onOpenChange={(open) => { if (!open) setIndex(null); }}
        onIndexChange={setIndex}
      />
    </>
  );
};

export const Single: Story = {
  render: () => <Demo count={1} />,
};

export const Multiple: Story = {
  render: () => <Demo count={3} />,
};

export const OpenByDefault: Story = {
  render: () => <Demo count={3} startOpen />,
};
