import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { ReaderPanel } from './ReaderPanel.js';
import { ReaderRail } from './ReaderRail.js';
import { InfoIcon, PilcrowIcon } from '@/elements/icons/index.js';
import { Eyebrow } from '@/elements/Eyebrow.js';

const meta = {
  tags: ['!autodocs'],
  title: 'Layout/ReaderPanel',
  component: ReaderPanel,
  args: {
    title: 'Highlights & notes',
    count: 6,
    children: <div className="p-5 text-body-sm text-ink-2">Panel body</div>,
  },
  parameters: { layout: 'fullscreen' },
  decorators: [
    (Story) => (
      <div className="flex h-80 justify-end bg-paper-2">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ReaderPanel>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Highlights: Story = {};
export const Info: Story = { args: { title: 'Document info', count: undefined } };
export const WithFooter: Story = {
  args: {
    footerSlot: (
      <Eyebrow className="border-t border-rule px-5 py-3">
        + Add to brain space
      </Eyebrow>
    ),
  },
};

const Reader = () => {
  const [active, setActive] = useState<'highlights' | 'info' | null>('highlights');
  const items = [
    { id: 'highlights', icon: PilcrowIcon, label: 'Highlights', count: 6 },
    { id: 'info', icon: InfoIcon, label: 'Document info' },
  ] as const;
  const panel = items.find(({ id }) => id === active);
  return (
    <>
      {panel && <ReaderPanel title={panel.label}><p className="p-5 text-body-sm text-ink-2">Panel body</p></ReaderPanel>}
      <ReaderRail active={active} onChange={setActive} items={items} />
    </>
  );
};

export const WithRail: Story = { render: () => <Reader /> };
