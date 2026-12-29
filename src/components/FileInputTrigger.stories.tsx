import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from './Button.js';
import { Icon } from '@/elements/Icon.js';
import { ImagePlusIcon } from '@/elements/icons/index.js';
import { FileInputTrigger } from './FileInputTrigger.js';

const meta = {
  title: 'Media/FileInputTrigger',
  component: FileInputTrigger,
} satisfies Meta<typeof FileInputTrigger>;

export default meta;
type Story = StoryObj<typeof meta>;

export const WithSecondaryButton: Story = {
  args: {
    accept: 'image/*',
    multiple: true,
    'aria-label': 'Choose pictures',
    onPick: () => {},
    children: (open: () => void) => (
      <Button kind="secondary" size="sm" onClick={open} className="gap-1.5">
        <Icon icon={ImagePlusIcon} size="sm" />
        Add picture
      </Button>
    ),
  },
};

export const Disabled: Story = {
  args: {
    accept: 'image/*',
    disabled: true,
    onPick: () => {},
    children: (open: () => void) => (
      <Button kind="secondary" size="sm" disabled onClick={open}>
        Add picture
      </Button>
    ),
  },
};

export const CameraCapture: Story = {
  args: {
    accept: 'image/*',
    capture: 'environment',
    onPick: () => {},
    children: (open: () => void) => (
      <Button kind="secondary" size="sm" onClick={open}>
        Take photo
      </Button>
    ),
  },
};
