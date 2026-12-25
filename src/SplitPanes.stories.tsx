import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Button } from './Button.js';
import { Info, List } from './icons.js';
import { InspectorRail } from './InspectorRail.js';
import { SplitPanes } from './SplitPanes.js';

const meta = { title: 'Layout/SplitPanes', component: SplitPanes } satisfies Meta<typeof SplitPanes>;
export default meta;

const Workspace = () => {
  const [value, setValue] = useState(50);
  const [active, setActive] = useState('details');
  const [mode, setMode] = useState<'icons' | 'open' | 'closed'>('icons');
  const items = [
    { id: 'details', icon: Info, label: 'Details' },
    { id: 'outline', icon: List, label: 'Outline' },
  ];
  return (
    <div className="flex h-96 w-full border border-rule bg-paper text-ink">
      <SplitPanes
        value={value}
        onChange={setValue}
        dividerLabel="Resize panes"
        leftHeader="Draft"
        leftContent={<p className="p-6">Drag the divider or use the arrow keys to resize.</p>}
        rightHeader="Notes"
        rightContent={mode === 'closed' && <Button onClick={() => { setMode('icons'); }}>Show inspector</Button>}
        aside={mode === 'icons' ? (
          <InspectorRail
            items={items}
            active={active}
            onSelect={setActive}
            expandLabel="Expand inspector"
            collapseLabel="Hide inspector"
            onExpand={() => { setMode('open'); }}
            onCollapse={() => { setMode('closed'); }}
          />
        ) : mode === 'open' && (
          <aside className="border-l border-rule p-3">
            <p>{items.find((item) => item.id === active)?.label}</p>
            <Button onClick={() => { setMode('icons'); }}>Collapse</Button>
          </aside>
        )}
      />
    </div>
  );
};

export const WithInspector: StoryObj = { render: () => <Workspace /> };
