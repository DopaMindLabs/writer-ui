import type { Meta, StoryObj } from '@storybook/react-vite';
import { IconButton } from '../components/IconButton.js';
import { MenuItem } from '../components/MenuItem.js';

const meta = {
  title: 'Foundations/InterfaceIcons',
  parameters: { layout: 'centered' },
} satisfies Meta;

export default meta;

export const ToolbarAndMenu: StoryObj<typeof meta> = {
  render: () => (
    <div className="flex flex-col gap-3">
      <div role="group" aria-label="Drawing tools" className="flex gap-1">
        <IconButton icon="undo" label="Undo" />
        <IconButton icon="redo" label="Redo" />
        <IconButton icon="brush" label="Brush" active />
        <IconButton icon="strokeWidth" strokeWidth={4} label="Stroke width" />
      </div>
      <div className="border border-rule p-1">
        <MenuItem icon="search" label="Search" />
        <MenuItem icon="strokeWidth" label="Stroke width" />
        <MenuItem icon="settings" label="Settings" />
      </div>
    </div>
  ),
};

export const ReadingTools: StoryObj<typeof meta> = {
  render: () => (
    <div role="group" aria-label="Reading tools" className="flex gap-1">
      <IconButton variant="tool" icon="selectText" label="Select text" active />
      <IconButton variant="tool" icon="highlight" label="Highlight" active={false} />
      <IconButton variant="tool" icon="addNote" label="Add note" />
      <IconButton variant="tool" icon="bookmark" label="Bookmark this page" active={false} />
      <IconButton variant="tool" icon="readingLook" label="Reading look" />
      <IconButton variant="tool" icon="fitWidth" label="Fit width" />
    </div>
  ),
};
