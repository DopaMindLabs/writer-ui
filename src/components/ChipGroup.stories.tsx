import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { palettes } from '@/palettes.js';
import { ChipGroup } from './ChipGroup.js';

const meta = {
  title: 'Atoms/ChipGroup',
  component: ChipGroup,
  args: {
    label: 'Theme',
    options: [{ label: 'Light', value: 'light' }, { label: 'Dark', value: 'dark' }],
    value: 'light',
  },
} satisfies Meta<typeof ChipGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Theme: Story = {};

export const ReadingWidth: Story = {
  args: {
    label: 'Reading width',
    options: [{ label: 'S', value: 's' }, { label: 'M', value: 'm' }, { label: 'L', value: 'l' }],
    value: 'm',
  },
};

const SyncInterval = () => {
  const [minutes, setMinutes] = useState(5);
  return (
    <ChipGroup
      label="Sync interval"
      options={[
        { label: 'Off', value: 0 },
        { label: '5 min', value: 5 },
        { label: '15 min', value: 15 },
        { label: '60 min', value: 60 },
      ]}
      value={minutes}
      onChange={setMinutes}
    />
  );
};

export const Interactive: Story = { render: () => <SyncInterval /> };

const Tags = () => {
  const [chosen, setChosen] = useState<readonly string[]>(['idea']);
  return (
    <ChipGroup
      label="Show highlights"
      options={[
        { label: 'Key idea', value: 'idea', colour: palettes.light['hl-yellow'] },
        { label: 'Method', value: 'method', colour: palettes.light['hl-blue'] },
      ]}
      value={chosen}
      onChange={(tag) => {
        setChosen(chosen.includes(tag) ? chosen.filter((item) => item !== tag) : [...chosen, tag]);
      }}
    />
  );
};

/** Pass a list as the value when several chips can be on. */
export const Several: Story = { render: () => <Tags /> };
