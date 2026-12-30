import type { Meta, StoryObj } from '@storybook/react-vite';
import { NoticeDock } from './NoticeDock.js';
import { Toast } from './Toast.js';

const meta = {
  title: 'Status/Toast',
  component: Toast,
  args: {
    kind: 'info',
    title: 'Chapter 3 deleted',
    action: 'Undo',
    dismissible: true,
    dismissLabel: 'Dismiss',
  },
  argTypes: {
    kind: { control: 'inline-radio', options: ['error', 'warning', 'success', 'info'] },
  },
} satisfies Meta<typeof Toast>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Undo: Story = {};

export const AllKinds: Story = {
  render: () => (
    <div className="grid gap-3">
      <Toast kind="error" title="Export failed" action="Try again" dismissible dismissLabel="Dismiss">
        The file could not be saved.
      </Toast>
      <Toast kind="warning" title="Sync paused" action="Reconnect" dismissible dismissLabel="Dismiss">
        Your changes are only on this device.
      </Toast>
      <Toast kind="success" title="PDF ready" action="Open" dismissible dismissLabel="Dismiss" />
      <Toast title="Chapter 3 deleted" action="Undo" dismissible dismissLabel="Dismiss" />
    </div>
  ),
};

/** Top right on tablet and desktop, above the bottom bar on phones. */
export const InTheDock: Story = {
  parameters: { layout: 'fullscreen' },
  render: (args) => <NoticeDock><Toast {...args} /></NoticeDock>,
};
