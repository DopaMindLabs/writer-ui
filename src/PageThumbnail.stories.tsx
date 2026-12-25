import type { Meta, StoryObj } from '@storybook/react-vite';
import { PageThumbnail } from './PageThumbnail.js';

const page = new Blob([
  '<svg xmlns="http://www.w3.org/2000/svg" width="64" height="90">',
  '<rect width="64" height="90" fill="white"/>',
  '<path d="M10 15h30M10 25h44M10 31h44M10 37h34" stroke="#333"/></svg>',
], { type: 'image/svg+xml' });

const meta = {
  title: 'Navigation/PageThumbnail',
  component: PageThumbnail,
  args: { label: 'Page 1', blob: page, pageNumber: 1, selected: false, onSelect: () => {} },
} satisfies Meta<typeof PageThumbnail>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Selected: Story = { args: { selected: true } };
