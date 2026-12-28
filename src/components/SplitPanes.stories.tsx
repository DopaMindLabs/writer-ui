import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Button } from './Button.js';
import { Eyebrow } from '@/elements/Eyebrow.js';
import { InfoIcon, ListIcon } from '@/elements/icons/index.js';
import { InspectorPanel } from './InspectorPanel.js';
import { InspectorRail } from './InspectorRail.js';
import { SplitPanes } from './SplitPanes.js';

const meta = { title: 'Layout/SplitPanes', component: SplitPanes } satisfies Meta<typeof SplitPanes>;
export default meta;

const Workspace = () => {
  const [value, setValue] = useState(50);
  const [active, setActive] = useState<'info' | 'outline'>('info');
  const [mode, setMode] = useState<'icons' | 'open' | 'closed'>('icons');
  const items = [
    { id: 'info', icon: InfoIcon, label: 'Details' },
    { id: 'outline', icon: ListIcon, label: 'Outline' },
  ] as const;
  return (
    <div className="flex h-96 w-full border border-rule bg-paper text-ink">
      <SplitPanes
        value={value}
        onChange={setValue}
        dividerLabel="Resize panes"
        leftHeader="Draft"
        leftContent={<p className="p-6 text-body">Drag the divider or use the arrow keys to resize.</p>}
        rightHeader={<Eyebrow>Notes</Eyebrow>}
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
          <InspectorPanel
            title="Draft"
            items={items}
            active={active}
            onSelect={setActive}
            collapseLabel="Collapse"
            onCollapse={() => { setMode('icons'); }}
          >
            <p className="p-4 text-body-sm text-ink-2">{items.find((item) => item.id === active)?.label}</p>
          </InspectorPanel>
        )}
      />
    </div>
  );
};

export const WithInspector: StoryObj = { render: () => <Workspace /> };
