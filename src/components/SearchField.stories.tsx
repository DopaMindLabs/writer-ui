import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { SearchField } from './SearchField.js';

const meta = {
  title: 'Forms/SearchField',
  component: SearchField,
  args: { 'aria-label': 'Search the library', placeholder: 'Title, writer or call number…', clearLabel: 'Clear search' },
} satisfies Meta<typeof SearchField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Empty: Story = {};
export const Filled: Story = { args: { defaultValue: 'bell-keeper' } };
export const Focused: Story = { args: { defaultValue: 'bell-keeper', autoFocus: true } };
export const Disabled: Story = { args: { disabled: true } };

export const Controlled: Story = {
  render: (args) => {
    const Controlled = () => {
      const [query, setQuery] = useState('the lighthouse');
      return (
        <div className="w-80">
          <SearchField
            {...args}
            value={query}
            onChange={(event) => { setQuery(event.currentTarget.value); }}
          />
        </div>
      );
    };
    return <Controlled />;
  },
};
