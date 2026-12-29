import type { Meta, StoryObj } from '@storybook/react-vite';
import { Link } from './Link.js';

const meta = {
  title: 'Atoms/Link',
  component: Link,
  args: { children: 'Read the brief →' },
} satisfies Meta<typeof Link>;

export default meta;
type Story = StoryObj<typeof meta>;

export const InternalGhost: Story = {
  args: { to: '/', kind: 'ghost', children: 'Back to library' },
};

export const InternalPrimary: Story = {
  args: { to: '/', kind: 'primary', children: 'Go home' },
};

export const InternalSecondary: Story = {
  args: { to: '/', kind: 'secondary', children: 'Peek inside' },
};

export const External: Story = {
  args: {
    href: 'https://example.com',
    kind: 'ghost',
    children: 'Read more on example.com →',
  },
};

export const ExternalPrimary: Story = {
  args: {
    href: 'https://example.com',
    kind: 'primary',
    children: 'Subscribe',
  },
};
