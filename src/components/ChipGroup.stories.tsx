import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { ChipGroup } from './ChipGroup';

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

/** Values can be numbers or names. Click a chip to choose it. */
export const Interactive: Story = { render: () => <SyncInterval /> };
