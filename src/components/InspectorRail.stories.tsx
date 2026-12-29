import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { EllipsisIcon, HistoryIcon, InfoIcon, ListIcon } from '@/elements/icons/index.js';
import { InspectorRail } from './InspectorRail.js';

const meta = {
  title: 'Navigation/InspectorRail',
  component: InspectorRail,
  args: {
    items: [],
    active: '',
    onSelect: () => {},
    expandLabel: '',
    collapseLabel: '',
    onExpand: () => {},
    onCollapse: () => {},
  },
} satisfies Meta<typeof InspectorRail>;

export default meta;
type Story = StoryObj<typeof meta>;

const SECTIONS = [
  { id: 'outline', icon: ListIcon, label: 'Outline' },
  { id: 'info', icon: InfoIcon, label: 'Info' },
  { id: 'history', icon: HistoryIcon, label: 'History' },
  { id: 'actions', icon: EllipsisIcon, label: 'Actions' },
] as const;

const Rail = () => {
  const [active, setActive] = useState<(typeof SECTIONS)[number]['id']>('outline');
  return (
    <div className="flex h-80">
      <InspectorRail
        items={SECTIONS}
        active={active}
        onSelect={setActive}
        expandLabel="Expand"
        collapseLabel="Hide"
        onExpand={() => {}}
        onCollapse={() => {}}
      />
    </div>
  );
};

export const Default: Story = { render: () => <Rail /> };
