import type { Meta, StoryObj } from '@storybook/react-vite';
import { StatusBadge } from './StatusBadge.js';

const meta = {
  title: 'Status/StatusBadge',
  component: StatusBadge,
  args: { kind: 'success', children: 'Saved' },
  argTypes: {
    kind: {
      control: 'inline-radio',
      options: ['error', 'warning', 'success', 'info'],
    },
    size: { control: 'inline-radio', options: ['sm', 'md'] },
    glyph: { control: 'boolean' },
  },
} satisfies Meta<typeof StatusBadge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Success: Story = {};
export const Error: Story = { args: { kind: 'error', children: 'Failed' } };
export const Warning: Story = { args: { kind: 'warning', children: 'Unsaved' } };
export const Info: Story = { args: { kind: 'info', children: 'New' } };
export const Medium: Story = { args: { size: 'md', children: 'Following' } };
export const WithoutIcon: Story = { args: { kind: 'error', glyph: false, children: 'Offline' } };

export const AllKinds: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <StatusBadge kind="success" size="md">Following</StatusBadge>
      <StatusBadge kind="success">Saved</StatusBadge>
      <StatusBadge kind="warning" size="md">Draft</StatusBadge>
      <StatusBadge kind="warning">Unsaved</StatusBadge>
      <StatusBadge kind="error" size="md">Failed</StatusBadge>
      <StatusBadge kind="error" glyph={false}>Offline</StatusBadge>
      <StatusBadge kind="info" size="md">New</StatusBadge>
      <StatusBadge kind="info">Beta</StatusBadge>
    </div>
  ),
};
