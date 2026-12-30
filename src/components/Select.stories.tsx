import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import type { SelectOption } from '@/elements/NativeSelect.js';
import { Select } from './Select.js';
import { Eyebrow } from '@/elements/Eyebrow.js';

const THEMES: SelectOption[] = [
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
  { value: 'hc-light', label: 'High contrast (light)' },
  { value: 'hc-dark', label: 'High contrast (dark)' },
  { value: 'system', label: 'Match system' },
];

const meta = {
  title: 'Forms/Select',
  component: Select,
  args: { 'aria-label': 'Theme', options: THEMES },
} satisfies Meta<typeof Select>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Rest: Story = {};
export const Focused: Story = { args: { autoFocus: true } };
export const Disabled: Story = { args: { disabled: true } };
export const Error: Story = { args: { error: true, defaultValue: 'dark' } };

export const Controlled: Story = {
  render: (args) => {
    const Controlled = () => {
      const [theme, setTheme] = useState('dark');
      return (
        <div className="w-72">
          <Select
            {...args}
            value={theme}
            onValueChange={setTheme}
          />
          <Eyebrow className="mt-2">
            Selected: {theme}
          </Eyebrow>
        </div>
      );
    };
    return <Controlled />;
  },
};
