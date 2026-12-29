import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { InlineRenameField } from './InlineRenameField.js';

const meta = {
  title: 'Forms/InlineRenameField',
  component: InlineRenameField,
  args: {
    label: 'Rename',
    value: '',
    onChange: () => {},
    onCommit: () => {},
    onKeyDown: () => {},
    error: null,
    variant: 'item',
  },
} satisfies Meta<typeof InlineRenameField>;

export default meta;
type Story = StoryObj<typeof meta>;

const Rename = ({ variant, start, error = null }: {
  variant: 'heading' | 'item';
  start: string;
  error?: string | null;
}) => {
  const [value, setValue] = useState(start);
  return (
    <div className="flex w-56 bg-paper-2 px-5 py-3">
      <InlineRenameField
        label="Rename"
        value={value}
        onChange={setValue}
        onCommit={() => {}}
        onKeyDown={() => {}}
        error={error}
        variant={variant}
      />
    </div>
  );
};

export const Document: Story = { render: () => <Rename variant="item" start="The bell-keeper" /> };
export const Section: Story = { render: () => <Rename variant="heading" start="World" /> };
export const Error: Story = {
  render: () => <Rename variant="item" start="World" error="That name is taken." />,
};
