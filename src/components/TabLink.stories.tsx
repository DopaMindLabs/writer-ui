import type { Meta, StoryObj } from '@storybook/react-vite';
import { TabLink } from './TabLink.js';

const meta = {
  title: 'Navigation/TabLink',
  component: TabLink,
  args: { icon: 'write', to: '/', active: true, compact: false, label: 'Write' },
} satisfies Meta<typeof TabLink>;

export default meta;
type Story = StoryObj<typeof meta>;

const MODES = [
  { icon: 'write', label: 'Write' },
  { icon: 'split', label: 'Split' },
  { icon: 'dump', label: 'Dump' },
] as const;

export const Text: Story = {
  render: () => (
    <nav aria-label="Mode" className="flex gap-4 text-caption">
      {MODES.map((mode, index) => (
        <TabLink key={mode.label} {...mode} to="/" active={index === 0} compact={false} />
      ))}
    </nav>
  ),
};

export const Compact: Story = {
  render: () => (
    <nav aria-label="Mode" className="flex gap-1">
      {MODES.map((mode, index) => (
        <TabLink key={mode.label} {...mode} to="/" active={index === 0} compact />
      ))}
    </nav>
  ),
};
