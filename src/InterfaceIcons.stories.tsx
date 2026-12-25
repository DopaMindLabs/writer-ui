import type { Meta, StoryObj } from '@storybook/react-vite';
import { IconButton } from './icon.js';
import { Brush, Redo2, Search, Settings, StrokeSample, Undo2 } from './icons.js';
import { MenuItem } from './MenuItem.js';

const meta = {
  title: 'Foundations/InterfaceIcons',
  parameters: { layout: 'centered' },
} satisfies Meta;

export default meta;

export const ToolbarAndMenu: StoryObj<typeof meta> = {
  render: () => (
    <div className="flex flex-col gap-3">
      <div role="group" aria-label="Drawing tools" className="flex gap-1">
        <IconButton icon={Undo2} label="Undo" />
        <IconButton icon={Redo2} label="Redo" />
        <IconButton icon={Brush} label="Brush" active />
        <IconButton icon={StrokeSample} strokeWidth={4} label="Stroke width" />
      </div>
      <div className="border border-rule p-1">
        <MenuItem icon={Search} label="Search" />
        <MenuItem icon={StrokeSample} label="Stroke width" />
        <MenuItem icon={Settings} label="Settings" />
      </div>
    </div>
  ),
};
