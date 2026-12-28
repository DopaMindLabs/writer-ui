import type { Meta, StoryObj } from '@storybook/react-vite';
import { IconButton } from '@/components/IconButton.js';
import { MenuItem } from '@/components/MenuItem.js';
import { Icon } from '@/elements/Icon.js';
import {
  ALargeSmallIcon,
  BookmarkIcon,
  BrushIcon,
  HighlighterIcon,
  MessageSquarePlusIcon,
  MoveHorizontalIcon,
  RedoIcon,
  SearchIcon,
  SettingsIcon,
  StrokeSampleIcon,
  TextCursorIcon,
  UndoIcon,
} from './index.js';
import * as artwork from './index.js';

const meta = {
  title: 'Foundations/InterfaceIcons',
  parameters: { layout: 'centered' },
} satisfies Meta;

export default meta;

export const ToolbarAndMenu: StoryObj<typeof meta> = {
  render: () => (
    <div className="flex flex-col gap-3">
      <div role="group" aria-label="Drawing tools" className="flex gap-1">
        <IconButton icon={UndoIcon} label="Undo" />
        <IconButton icon={RedoIcon} label="Redo" />
        <IconButton icon={BrushIcon} label="Brush" active />
        <IconButton icon={StrokeSampleIcon} strokeWidth={4} label="Stroke width" />
      </div>
      <div className="border border-rule p-1">
        <MenuItem icon={SearchIcon} label="Search" />
        <MenuItem icon={StrokeSampleIcon} label="Stroke width" />
        <MenuItem icon={SettingsIcon} label="Settings" />
      </div>
    </div>
  ),
};

export const ReadingTools: StoryObj<typeof meta> = {
  render: () => (
    <div role="group" aria-label="Reading tools" className="flex gap-1">
      <IconButton variant="tool" icon={TextCursorIcon} label="Select text" active />
      <IconButton variant="tool" icon={HighlighterIcon} label="Highlight" active={false} />
      <IconButton variant="tool" icon={MessageSquarePlusIcon} label="Add note" />
      <IconButton variant="tool" icon={BookmarkIcon} label="Bookmark this page" active={false} />
      <IconButton variant="tool" icon={ALargeSmallIcon} label="Reading look" />
      <IconButton variant="tool" icon={MoveHorizontalIcon} label="Fit width" />
    </div>
  ),
};

/** Named components available from the package root. */
export const EveryIcon: StoryObj<typeof meta> = {
  parameters: { layout: 'padded' },
  render: () => (
    <ul className="grid grid-cols-[repeat(auto-fill,minmax(170px,1fr))] gap-x-4 gap-y-3">
      {Object.entries(artwork).map(([name, Glyph]) => (
        <li key={name} className="flex items-center gap-2.5 text-caption text-ink-2">
          <Icon icon={Glyph} size="md" />
          {name}
        </li>
      ))}
    </ul>
  ),
};
