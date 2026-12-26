import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { EditTextField } from './EditTextField.js';

const meta = {
  title: 'Forms/EditTextField',
  component: EditTextField,
  args: { label: 'Title', value: '', onChange: () => {} },
} satisfies Meta<typeof EditTextField>;

export default meta;
type Story = StoryObj<typeof meta>;

interface FieldProps {
  label: string;
  start: string;
  mono?: boolean;
  numeric?: boolean;
  autoFocus?: boolean;
}

const Field = ({ start, ...props }: FieldProps) => {
  const [value, setValue] = useState(start);
  return <EditTextField {...props} value={value} onChange={setValue} className="w-72" />;
};

export const Default: Story = { render: () => <Field label="Title" start="The Long Quiet" /> };
export const Focused: Story = { render: () => <Field label="Title" start="The Long Quiet" autoFocus /> };
export const Number: Story = { render: () => <Field label="Year" start="1997" numeric /> };
export const Code: Story = { render: () => <Field label="Citation key" start="voss1997" mono /> };
