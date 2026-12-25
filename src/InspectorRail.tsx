import { ChevronLeft, X, type LucideIcon } from './icons.js';
import { IconButton } from './icon.js';
import { InspectorSectionIcon } from './InspectorSectionIcon.js';

export interface InspectorRailProps<Key extends string> {
  items: readonly { id: Key; label: string; icon: LucideIcon }[];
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
      <InspectorSectionIcon
        key={id}
        label={label}
        icon={icon}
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
