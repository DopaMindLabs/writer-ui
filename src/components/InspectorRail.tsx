import { ChevronLeft, X } from '../icons/index.js';
import type { IconName, IconSource } from '../icons/icon.js';
import { IconButton } from './IconButton.js';
import { InspectorSectionButton } from './InspectorSectionButton.js';

export { InspectorPanel, type InspectorPanelProps } from './InspectorPanel.js';

type InspectorItem<Key extends string> =
  | { id: Key & IconName; label: string; icon?: never }
  | { id: Key; label: string; icon: IconSource };

export interface InspectorRailProps<Key extends string> {
  items: readonly InspectorItem<Key>[];
  active: Key;
  onSelect: (id: Key) => void;
  expandLabel: string;
  collapseLabel: string;
  onExpand: () => void;
  onCollapse: () => void;
  testId?: string;
}

export const InspectorRail = <Key extends string>({
  items, active, onSelect, expandLabel, collapseLabel, onExpand, onCollapse, testId,
}: InspectorRailProps<Key>) => (
  <aside
    data-testid={testId}
    className="hidden w-11 shrink-0 flex-col items-center gap-1 border-l border-rule bg-paper-2 py-3.5 md:flex"
  >
    <IconButton
      data-testid={testId && `${testId}-expand`}
      icon={ChevronLeft}
      label={expandLabel}
      title={expandLabel}
      onClick={onExpand}
    />
    <div className="my-1.5 h-px w-4 bg-rule" aria-hidden />
    {items.map(({ id, icon, label }) => (
      <InspectorSectionButton
        key={id}
        label={label}
        icon={icon ?? id}
        active={active === id}
        testId={testId && `${testId}-${id}`}
        onSelect={() => { onSelect(id); }}
      />
    ))}
    <div className="flex-1" />
    <IconButton
      data-testid={testId && `${testId}-collapse`}
      icon={X}
      label={collapseLabel}
      title={collapseLabel}
      onClick={onCollapse}
    />
  </aside>
);
