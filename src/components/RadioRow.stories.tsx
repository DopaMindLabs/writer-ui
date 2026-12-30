import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { RadioRow, type RadioOption } from './RadioRow.js';
import { Eyebrow } from '@/elements/Eyebrow.js';

const THEMES: RadioOption[] = [
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
  { value: 'system', label: 'Match system' },
];

const meta = {
  title: 'Forms/RadioRow',
  component: RadioRow,
  args: { 'aria-label': 'Theme', name: 'theme', options: THEMES, value: 'light', onChange: () => {} },
} satisfies Meta<typeof RadioRow>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const DarkActive: Story = { args: { value: 'dark' } };
export const Disabled: Story = { args: { disabled: true } };

export const Controlled: Story = {
  render: (args) => {
    const Controlled = () => {
      const [theme, setTheme] = useState('light');
      return (
        <div className="space-y-2">
          <RadioRow {...args} value={theme} onChange={setTheme} />
          <Eyebrow>
            Selected: {theme}
          </Eyebrow>
        </div>
      );
    };
    return <Controlled />;
  },
};
