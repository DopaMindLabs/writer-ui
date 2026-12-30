import { expect } from 'storybook/test';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { MenuItem } from './MenuItem.js';
import { CopyIcon, PencilIcon, SaveIcon } from '@/elements/icons/index.js';
import { Separator } from '@/elements/Separator.js';

const meta = {
  title: 'Menus/MenuItem',
  component: MenuItem,
  args: { label: 'Rename' },
  argTypes: {
    danger: { control: 'boolean' },
    disabled: { control: 'boolean' },
    checked: { control: 'boolean' },
  },
  decorators: [
    (Story) => (
      <div className="w-60 border border-rule bg-paper py-1.5">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof MenuItem>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithIcon: Story = {
  args: { label: 'Rename', icon: PencilIcon },
};

export const WithShortcut: Story = {
  args: { label: 'Save version', icon: SaveIcon, shortcut: 'S' },
};

export const Checked: Story = {
  args: { label: 'Medium', checked: true },
};

export const LeadingCheck: Story = {
  render: () => (
    <>
      <MenuItem label="Welcome tour" checked checkPosition="leading" shortcut="?" />
      <MenuItem label="Writing tour" checkPosition="leading" />
      <MenuItem label="Citations tour" checkPosition="leading" />
    </>
  ),
};

export const Disabled: Story = {
  args: { label: 'Two-column', disabled: true },
};

export const DangerUnderDivider: Story = {
  render: () => (
    <>
      <MenuItem label="Duplicate" icon={CopyIcon} shortcut="D" />
      <Separator />
      <MenuItem label="Delete document" danger />
    </>
  ),
};

export const InvertedHighlight: Story = {
  args: WithShortcut.args,
  play: async ({ canvas }) => {
    const row = canvas.getByRole('button');
    const foreground = getComputedStyle(row).color;
    await expect(row.querySelector('svg')).toHaveStyle({ color: foreground });
    await expect(canvas.getByText('S')).toHaveStyle({ color: foreground });
  },
  render: (args) => <MenuItem {...args} data-highlighted="" />,
  decorators: [
    (Story) => (
      <div className="[--writer-menu-highlight:var(--ink)] [--writer-menu-highlight-ink:var(--paper)]">
        <Story />
      </div>
    ),
  ],
};
