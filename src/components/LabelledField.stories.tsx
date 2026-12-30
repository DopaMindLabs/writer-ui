import type { Meta, StoryObj } from '@storybook/react-vite';
import { LabelledField } from './LabelledField.js';
import { SearchField } from './SearchField.js';
import { Select } from './Select.js';
import { TextField } from './TextField.js';

const meta = {
  title: 'Forms/LabelledField',
  component: LabelledField,
  args: { label: 'Title', children: <TextField defaultValue="The Long Quiet" /> },
  decorators: [(Story) => <div className="w-72"><Story /></div>],
} satisfies Meta<typeof LabelledField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Text: Story = {};
export const Search: Story = {
  args: { label: 'Find a chapter', children: <SearchField defaultValue="Harbour" clearLabel="Clear search" /> },
};
export const Choice: Story = {
  args: {
    label: 'Collection',
    children: <Select options={[{ value: 'thesis', label: 'Thesis reading' }, { value: 'lectures', label: 'Lectures' }]} />,
  },
};
export const WithError: Story = {
  args: { label: 'Year', error: 'Use four digits.', children: <TextField error defaultValue="19" /> },
};
