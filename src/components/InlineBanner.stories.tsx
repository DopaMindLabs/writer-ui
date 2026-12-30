import type { Meta, StoryObj } from '@storybook/react-vite';
import { InlineBanner } from './InlineBanner.js';

const meta = {
  title: 'Status/InlineBanner',
  component: InlineBanner,
  args: {
    kind: 'info',
    title: 'Heads up',
    children: 'A neutral notice with a little more detail beneath the title.',
  },
  argTypes: {
    kind: {
      control: 'inline-radio',
      options: ['error', 'warning', 'success', 'info'],
    },
    dismissible: { control: 'boolean' },
  },
} satisfies Meta<typeof InlineBanner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Info: Story = {};

export const Reconnect: Story = {
  args: {
    kind: 'warning',
    title: 'Folder access paused',
    children: 'Grant access again to resume manual and scheduled sync.',
    action: 'Reconnect',
  },
};

export const Dismissible: Story = {
  args: { kind: 'success', title: 'Imported', children: '12 files imported.', dismissible: true, dismissLabel: 'Dismiss' },
};

export const Error: Story = {
  args: {
    kind: 'error',
    title: 'Backup failed',
    children: 'The folder could not be reached.',
    action: 'Try again',
  },
};

export const AllKinds: Story = {
  render: () => (
    <div className="grid w-[min(480px,100vw-2rem)] max-w-full gap-3">
      <InlineBanner kind="error" title="Backup failed" action="Try again">
        The folder could not be reached.
      </InlineBanner>
      <InlineBanner kind="warning" title="Unsaved changes in 2 documents" action="Save now">
        They are only on this device.
      </InlineBanner>
      <InlineBanner kind="success" title="Imported" dismissible dismissLabel="Dismiss">
        12 files imported.
      </InlineBanner>
      <InlineBanner kind="info" title="Heads up" dismissible dismissLabel="Dismiss">
        A new version is ready to install.
      </InlineBanner>
    </div>
  ),
};
