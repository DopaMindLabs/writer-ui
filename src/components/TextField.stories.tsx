import type { Meta, StoryObj } from '@storybook/react-vite';
import { TextField } from './TextField.js';
import { Eyebrow } from '@/elements/Eyebrow.js';

const meta = {
  title: 'Forms/TextField',
  component: TextField,
  args: { placeholder: 'title…' },
  argTypes: {
    variant: { control: 'inline-radio', options: ['baseline', 'bare', 'edit'] },
  },
} satisfies Meta<typeof TextField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Rest: Story = {};
export const Filled: Story = { args: { defaultValue: 'On reading slowly' } };
export const Focused: Story = { args: { defaultValue: 'On reading slowly', autoFocus: true } };
export const Disabled: Story = { args: { disabled: true } };
export const Error: Story = {
  args: { 'aria-label': 'Title', defaultValue: 'invalid value', error: true },
};

export const Edit: Story = { args: { variant: 'edit', defaultValue: 'Chapter title' } };

export const Bare: Story = {
  args: {
    variant: 'bare',
    defaultValue: 'borderless inline edit',
    className: 'text-heading font-medium',
  },
};

export const InlineEdit: Story = {
  render: () => (
    <div className="w-80 space-y-2">
      <Eyebrow>
        Sidebar space name
      </Eyebrow>
      <TextField
        variant="bare"
        defaultValue="On reading slowly"
        className="text-heading font-medium"
      />
      <Eyebrow className="pt-4">
        Topbar doc name
      </Eyebrow>
      <TextField
        variant="bare"
        defaultValue="The bell-keeper"
        className="w-40 text-body font-medium"
      />
    </div>
  ),
};

export const Matrix: Story = {
  render: () => (
    <div className="grid w-80 gap-4">
      <TextField placeholder="baseline · rest" />
      <TextField defaultValue="baseline · filled" />
      <TextField defaultValue="baseline · autofocus" autoFocus />
      <TextField placeholder="baseline · disabled" disabled />
      <TextField defaultValue="baseline · error" error />
      <TextField variant="bare" placeholder="bare · rest" />
      <TextField variant="bare" defaultValue="bare · filled" />
      <TextField variant="bare" placeholder="bare · disabled" disabled />
      <TextField variant="bare" defaultValue="bare · error" error />
    </div>
  ),
};
