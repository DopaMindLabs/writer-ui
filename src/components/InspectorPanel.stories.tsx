import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { InspectorPanel } from './InspectorPanel.js';
import { MetaRow } from './MetaRow.js';

const meta = {
  title: 'Navigation/InspectorPanel',
  component: InspectorPanel,
  args: { title: '', items: [], active: '', onSelect: () => {}, collapseLabel: '', onCollapse: () => {}, children: null },
} satisfies Meta<typeof InspectorPanel>;

export default meta;
type Story = StoryObj<typeof meta>;

const TABS = [
  { id: 'outline', label: 'Outline' },
  { id: 'info', label: 'Info' },
  { id: 'history', label: 'History' },
  { id: 'actions', label: 'Actions' },
] as const;

const Inspector = () => {
  const [active, setActive] = useState<(typeof TABS)[number]['id']>('info');
  return (
    <div className="flex h-80">
      <InspectorPanel
        title="The bell-keeper"
        items={TABS}
        active={active}
        onSelect={setActive}
        collapseLabel="Collapse"
        onCollapse={() => {}}
      >
        <div className="p-4">
          <MetaRow label="Words" value="1,204 / 1,500" />
          <MetaRow label="Created" value="14 days ago" />
          <MetaRow label="Status" value="Draft" />
        </div>
      </InspectorPanel>
    </div>
  );
};

export const Default: Story = { render: () => <Inspector /> };
