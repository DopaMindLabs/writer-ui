import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from './Button.js';
import { SettingRow } from './SettingRow.js';

const meta = {
  title: 'Settings/SettingRow',
  component: SettingRow,
  parameters: { layout: 'padded' },
  args: { label: 'Compact density', children: null },
} satisfies Meta<typeof SettingRow>;

export default meta;
type Story = StoryObj<typeof meta>;

export const WithHint: Story = {
  render: (args) => (
    <div className="w-[min(560px,100vw-2rem)] max-w-full">
      <SettingRow {...args} hint="Tighter spacing across the app.">
        <Button kind="secondary" size="sm">
          Toggle
        </Button>
      </SettingRow>
    </div>
  ),
};

export const NoHint: Story = {
  render: (args) => (
    <div className="w-[min(560px,100vw-2rem)] max-w-full">
      <SettingRow {...args}>
        <Button kind="secondary" size="sm">
          Toggle
        </Button>
      </SettingRow>
    </div>
  ),
};

export const Disabled: Story = {
  render: (args) => (
    <div className="w-[min(560px,100vw-2rem)] max-w-full">
      <SettingRow {...args} hint="Coming soon." disabled>
        <Button kind="secondary" size="sm" disabled>
          Toggle
        </Button>
      </SettingRow>
    </div>
  ),
};
