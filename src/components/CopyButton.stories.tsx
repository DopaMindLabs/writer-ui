import type { Meta, StoryObj } from '@storybook/react-vite';
import { CopyButton } from './CopyButton.js';

const meta = {
  title: 'Atoms/CopyButton',
  component: CopyButton,
  args: {
    value: 'W1:ICEiIyQl',
    label: 'Copy code',
    title: 'Copy',
    copiedLabel: 'Code copied',
    copiedTitle: 'Copied',
  },
} satisfies Meta<typeof CopyButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const BesideText: Story = {
  render: (args) => (
    <div className="flex items-center gap-3 border border-rule px-3 py-2">
      <span className="font-mono text-control text-ink">{args.value}</span>
      <CopyButton {...args} />
    </div>
  ),
};
