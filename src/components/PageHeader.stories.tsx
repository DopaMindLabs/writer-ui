import type { Meta, StoryObj } from '@storybook/react-vite';
import { PageHeader } from './PageHeader.js';

const meta = {
  title: 'Layout/PageHeader',
  component: PageHeader,
  parameters: { layout: 'padded' },
  args: {
    breadcrumb: 'Settings',
    title: 'Appearance',
    subtitle: 'Themes, colours and how wide the page reads.',
  },
} satisfies Meta<typeof PageHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
