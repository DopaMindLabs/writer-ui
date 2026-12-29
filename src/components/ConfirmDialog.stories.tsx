import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { ConfirmDialog } from './ConfirmDialog.js';
import { Button } from './Button.js';

const meta = {
  title: 'Overlays/ConfirmDialog',
  component: ConfirmDialog,
  parameters: { layout: 'centered' },
  tags: ['!autodocs'],
} satisfies Meta<typeof ConfirmDialog>;

export default meta;
type Story = StoryObj<typeof meta>;

interface DemoProps {
  confirmKind?: 'primary' | 'dangerous';
  startOpen?: boolean;
}

const Demo = ({ confirmKind, startOpen = false }: DemoProps) => {
  const [open, setOpen] = useState(startOpen);
  const destructive = confirmKind === 'dangerous';
  return (
    <>
      <Button size="sm" onClick={() => { setOpen(true); }}>
        Open confirm
      </Button>
      <ConfirmDialog
        open={open}
        onOpenChange={setOpen}
        title={destructive ? 'Delete this section?' : 'Restore this version?'}
        description={destructive
          ? 'Its documents move to the section above.'
          : 'Your current text is saved as a version first, so you can undo this.'}
        confirmLabel={destructive ? 'Delete section' : 'Restore'}
        cancelLabel="Cancel"
        closeLabel="Close"
        confirmKind={confirmKind}
        onConfirm={() => undefined}
      />
    </>
  );
};

export const Default: Story = {
  args: {
    open: false,
    onOpenChange: () => undefined,
    title: '',
    confirmLabel: '',
    cancelLabel: '',
    closeLabel: '',
    onConfirm: () => undefined,
  },
  render: () => <Demo />,
};

export const Destructive: Story = {
  args: { ...Default.args },
  render: () => <Demo confirmKind="dangerous" />,
};

export const OpenByDefault: Story = {
  args: { ...Default.args },
  render: () => <Demo startOpen />,
};

export const DestructiveOpen: Story = {
  args: { ...Default.args },
  render: () => <Demo confirmKind="dangerous" startOpen />,
};
