import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  Ellipsis,
  EllipsisVertical,
  Highlighter,
  Maximize2,
  Search,
} from '@/icons/index.js';
import { Glyph } from './Glyph.js';
import { Icon } from '@/icons/Icon.js';

const ICONS = [
  { name: 'More', icon: Ellipsis },
  { name: 'Search', icon: Search },
  { name: 'Focus', icon: Maximize2 },
  { name: 'Menu', icon: EllipsisVertical },
  { name: 'Highlight', icon: Highlighter },
] as const;

const meta = {
  title: 'Atoms/Glyph',
  component: Glyph,
  args: { label: 'More', children: <Icon icon={Ellipsis} size="sm" /> },
  argTypes: {
    size: { control: { type: 'number', min: 14, max: 32, step: 2 } },
    on: { control: 'boolean' },
    italic: { control: 'boolean' },
  },
} satisfies Meta<typeof Glyph>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Rest: Story = {};
export const On: Story = { args: { on: true } };
export const HelpItalic: Story = {
  args: { label: 'Help', children: '?', italic: true },
};

export const Matrix: Story = {
  render: () => (
    <div className="flex items-center gap-3">
      {ICONS.map(({ name, icon }) => (
        <div key={name} className="flex flex-col items-center gap-2">
          <Glyph label={`${name} at rest`}>
            <Icon icon={icon} size="sm" />
          </Glyph>
          <Glyph label={`${name} on`} on>
            <Icon icon={icon} size="sm" />
          </Glyph>
        </div>
      ))}
      <div className="flex flex-col items-center gap-2">
        <Glyph label="Help" italic>
          ?
        </Glyph>
        <Glyph label="Help on" italic on>
          ?
        </Glyph>
      </div>
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className="flex items-center gap-3">
      <Glyph label="14" size={14}>
        <Icon icon={Ellipsis} size="xs" />
      </Glyph>
      <Glyph label="18" size={18}>
        <Icon icon={Ellipsis} size="xs" />
      </Glyph>
      <Glyph label="22" size={22}>
        <Icon icon={Ellipsis} size="xs" />
      </Glyph>
      <Glyph label="28" size={28}>
        <Icon icon={Ellipsis} size="xs" />
      </Glyph>
    </div>
  ),
};
