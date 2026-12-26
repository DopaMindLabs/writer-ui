import type { Meta, StoryObj } from '@storybook/react-vite';
import { StatusGlyph } from './StatusGlyph.js';

const meta = {
  title: 'Status/StatusGlyph',
  component: StatusGlyph,
  args: { kind: 'info', children: 'Noticed · 22:14' },
  argTypes: {
    kind: {
      control: 'inline-radio',
      options: ['error', 'warning', 'success', 'info'],
    },
    size: { control: 'inline-radio', options: ['caption', 'label'] },
  },
} satisfies Meta<typeof StatusGlyph>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Error: Story = { args: { kind: 'error', children: 'Failed' } };
export const Warning: Story = { args: { kind: 'warning', children: 'Unsaved' } };
export const Success: Story = { args: { kind: 'success', children: 'Saved' } };
export const Info: Story = {};
export const Label: Story = {
  args: { kind: 'success', size: 'label', children: 'Following' },
};

export const AllKinds: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-6">
      <StatusGlyph kind="error">Failed</StatusGlyph>
      <StatusGlyph kind="warning">Unsaved</StatusGlyph>
      <StatusGlyph kind="success">Saved</StatusGlyph>
      <StatusGlyph kind="info">Noticed · 22:14</StatusGlyph>
    </div>
  ),
};
