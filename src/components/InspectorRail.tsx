import type { IconSource } from '@/elements/Icon.js';
import { IconButton } from './IconButton.js';
import { ChevronLeftIcon, CloseIcon } from '@/elements/icons/index.js';
import { InspectorSectionButton } from './InspectorSectionButton.js';

export interface InspectorRailProps<Key extends string> {
  items: readonly { id: Key; label: string; icon: IconSource }[];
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
    className="hidden w-11 shrink-0 flex-col items-center gap-1 border-s border-rule bg-paper-2 py-3.5 md:flex"
  >
    <IconButton
      data-testid={testId && `${testId}-expand`}
      icon={ChevronLeftIcon}
      className="rtl:rotate-180"
      label={expandLabel}
      title={expandLabel}
      onClick={onExpand}
    />
    <div className="my-1.5 h-px w-4 bg-rule" aria-hidden />
    {items.map(({ id, icon, label }) => (
      <InspectorSectionButton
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
      icon={CloseIcon}
      label={collapseLabel}
      title={collapseLabel}
      onClick={onCollapse}
    />
  </aside>
);
