import type { Meta, StoryObj } from '@storybook/react-vite';
import { NoticeDock } from './NoticeDock.js';
import { Toast } from './Toast.js';

const meta = {
  title: 'Status/NoticeDock',
  component: NoticeDock,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof NoticeDock>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * The dock with the notice it was built for: a persistent status that must be
 * visible from any screen and interrupt none of them.
 */
export const WithAToast: Story = {
  args: {
    children: (
      <Toast kind="warning" title="Device sync interrupted" action="Open device sync">
        Your other device is no longer connected. Nothing has been lost.
      </Toast>
    ),
  },
};

export const WithError: Story = {
  args: {
    children: (
      <Toast kind="error" title="Backup failed" action="Try again">
        The folder could not be reached.
      </Toast>
    ),
  },
};
