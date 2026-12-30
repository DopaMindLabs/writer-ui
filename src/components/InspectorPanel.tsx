import type { ReactNode } from '@/libs/react.js';
import { ButtonBase } from '@/elements/ButtonBase.js';
import { cn } from '@/utils/cn.js';
import { IconButton } from './IconButton.js';
import { ChevronRightIcon } from '@/elements/icons/index.js';
import { eyebrowRecipe } from './recipes.js';

export interface InspectorPanelProps<Key extends string> {
  title: string;
  items: readonly { id: Key; label: string }[];
  active: Key;
  onSelect: (id: Key) => void;
  collapseLabel: string;
  onCollapse: () => void;
  children: ReactNode;
  className?: string;
  testId?: string;
}

export const InspectorPanel = <Key extends string>({
  title, items, active, onSelect, collapseLabel, onCollapse, children, className, testId,
}: InspectorPanelProps<Key>) => (
  <aside
    data-testid={testId}
    className={cn(
      'relative hidden w-(--writer-inspector-width) shrink-0 flex-col border-s border-rule bg-paper-2 md:flex',
      className,
    )}
  >
    <div className="flex items-center gap-2 border-b border-rule-s px-4 py-3">
      <span data-testid={testId && `${testId}-name`} className={cn(eyebrowRecipe(), 'flex-1 truncate')}>
        {title}
      </span>
      <IconButton
        data-testid={testId && `${testId}-collapse`}
        icon={ChevronRightIcon}
        label={collapseLabel}
        onClick={onCollapse}
        className="writer-icon-inline rtl:rotate-180 hidden md:inline-flex"
      />
    </div>
    <div className="flex border-b border-rule-s">
      {items.map(({ id, label }) => (
        <ButtonBase
          key={id}
          data-testid={testId && `${testId}-tab-${id}`}
          onClick={() => { onSelect(id); }}
          aria-current={active === id ? 'page' : undefined}
          className="writer-tab -mb-px flex-1 border-b-2 px-1.5 py-2 text-center text-caption"
        >
          {label}
        </ButtonBase>
      ))}
    </div>
    <div data-testid={testId && `${testId}-pane-${active}`} className="flex-1 overflow-auto">
      {children}
    </div>
  </aside>
);
