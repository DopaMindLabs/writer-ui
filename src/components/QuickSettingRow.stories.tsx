import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from './Button.js';
import { ChipGroup } from './ChipGroup.js';
import { Kbd } from '@/elements/Kbd.js';
import { MenuDivider } from './MenuDivider.js';
import { PillToggle } from './PillToggle.js';
import { Popover, PopoverContent, PopoverTrigger } from '@/elements/Popover/index.js';
import { PopoverMenuItem } from './PopoverMenuItem.js';
import { QuickLink } from './QuickLink.js';
import { QuickSettingRow } from './QuickSettingRow.js';
import { ArrowRightIcon } from '@/elements/icons/index.js';
import { QuickSettingsLabel } from './QuickSettingsLabel.js';

const meta = {
  title: 'Settings/QuickSettingRow',
  component: QuickSettingRow,
  // The panel story opens by itself, which would cover the docs page.
  tags: ['!autodocs'],
  parameters: { layout: 'padded' },
  args: {
    label: 'Focus mode',
    hint: <Kbd keys="mod+." />,
    children: <PillToggle on={false} label="Focus mode" onToggle={() => {}} />,
  },
} satisfies Meta<typeof QuickSettingRow>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Row: Story = {
  render: (args) => (
    <div className="w-72">
      <QuickSettingRow {...args} />
    </div>
  ),
};

const THEMES = [
  { label: 'Light', value: 'light' },
  { label: 'Dark', value: 'dark' },
  { label: 'HC light', value: 'hc-light' },
  { label: 'HC dark', value: 'hc-dark' },
];
const WIDTHS = [{ label: 'S', value: 's' }, { label: 'M', value: 'm' }, { label: 'L', value: 'l' }];

const Panel = () => {
  const [theme, setTheme] = useState('light');
  const [focus, setFocus] = useState(false);
  const [width, setWidth] = useState('m');
  return (
    <Popover defaultOpen>
      <PopoverTrigger asChild>
        <Button kind="secondary" size="sm">Quick settings</Button>
      </PopoverTrigger>
      <PopoverContent className="w-72 p-0">
        <QuickSettingRow label="Theme">
          <ChipGroup label="Theme" options={THEMES} value={theme} onChange={setTheme} />
        </QuickSettingRow>
        <QuickSettingRow label="Focus mode" hint={<Kbd keys="mod+." />}>
          <PillToggle on={focus} label="Focus mode" onToggle={() => { setFocus(!focus); }} />
        </QuickSettingRow>
        <QuickSettingRow label="Reading width">
          <ChipGroup label="Reading width" options={WIDTHS} value={width} onChange={setWidth} />
        </QuickSettingRow>
        <QuickSettingsLabel>More</QuickSettingsLabel>
        <PopoverMenuItem kbd="?">Help and shortcuts</PopoverMenuItem>
        <PopoverMenuItem>What’s new</PopoverMenuItem>
        <PopoverMenuItem>About</PopoverMenuItem>
        <MenuDivider />
        <QuickLink to="/" label="Full settings" icon={ArrowRightIcon} kbd={<Kbd keys="mod+," />} />
      </PopoverContent>
    </Popover>
  );
};

export const OpenPanel: Story = { render: () => <Panel /> };
