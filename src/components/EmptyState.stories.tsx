import type { Meta, StoryObj } from '@storybook/react-vite';
import { Icon } from '@/elements/Icon.js';
import { LibraryIcon } from '@/elements/icons/index.js';
import { Button } from './Button.js';
import { EmptyState } from './EmptyState.js';

const meta = {
  title: 'Status/EmptyState',
  component: EmptyState,
  args: { caption: 'No syncs yet.' },
} satisfies Meta<typeof EmptyState>;

export default meta;
type Story = StoryObj<typeof meta>;

export const CaptionOnly: Story = {};

export const WithTitle: Story = {
  args: {
    title: 'Folder sync unavailable',
    caption: 'Use a Chromium-based browser to connect a local folder.',
  },
};

export const WithActions: Story = {
  args: {
    title: 'No PDFs yet',
    caption: undefined,
    picture: <Icon icon={LibraryIcon} size="lg" className="text-ink-3" />,
    actions: <><Button kind="secondary">Connect a folder</Button><Button>Add PDF</Button></>,
  },
};
