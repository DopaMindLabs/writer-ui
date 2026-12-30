import type { Meta, StoryObj } from '@storybook/react-vite';
import { Input } from './Input.js';

const meta = {
  title: 'Forms/Input',
  component: Input,
  parameters: { layout: 'padded' },
  args: { 'aria-label': 'Title', placeholder: 'Type here…' },
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => <Input {...args} className="w-72" />,
};

export const Filled: Story = {
  render: (args) => <Input {...args} defaultValue="Drafted title" className="w-72" />,
};

export const Disabled: Story = {
  render: (args) => <Input {...args} disabled className="w-72" />,
};

export const Password: Story = {
  render: (args) => (
    <Input {...args} type="password" aria-label="Password" defaultValue="secret" className="w-72" />
  ),
};

export const Matrix: Story = {
  render: () => (
    <div className="flex w-72 flex-col gap-3">
      <Input aria-label="New title" placeholder="Untitled" />
      <Input aria-label="Saved title" defaultValue="Draft" />
      <Input aria-label="Locked title" disabled placeholder="Unavailable" />
    </div>
  ),
};
