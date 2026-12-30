import type { Meta, StoryObj } from '@storybook/react-vite';
import { TextField } from './TextField.js';
import { Eyebrow } from '@/elements/Eyebrow.js';

const meta = {
  title: 'Forms/TextField',
  component: TextField,
  args: { 'aria-label': 'Title', placeholder: 'Title…' },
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
      <Eyebrow id="space-name">
        Sidebar space name
      </Eyebrow>
      <TextField
        variant="bare"
        aria-labelledby="space-name"
        defaultValue="On reading slowly"
        className="text-heading font-medium"
      />
      <Eyebrow id="document-name" className="pt-4">
        Document name
      </Eyebrow>
      <TextField
        variant="bare"
        aria-labelledby="document-name"
        defaultValue="The bell-keeper"
        className="w-40 text-body font-medium"
      />
    </div>
  ),
};

export const Matrix: Story = {
  render: () => (
    <div className="grid w-80 gap-4">
      <TextField aria-label="Baseline rest" placeholder="baseline · rest" />
      <TextField aria-label="Baseline filled" defaultValue="baseline · filled" />
      <TextField aria-label="Baseline autofocus" defaultValue="baseline · autofocus" autoFocus />
      <TextField aria-label="Baseline disabled" placeholder="baseline · disabled" disabled />
      <TextField aria-label="Baseline error" defaultValue="baseline · error" error />
      <TextField aria-label="Bare rest" variant="bare" placeholder="bare · rest" />
      <TextField aria-label="Bare filled" variant="bare" defaultValue="bare · filled" />
      <TextField aria-label="Bare disabled" variant="bare" placeholder="bare · disabled" disabled />
      <TextField aria-label="Bare error" variant="bare" defaultValue="bare · error" error />
    </div>
  ),
};
