import type { ReactNode } from '@/libs/react.js';
import { ButtonBase } from '@/elements/ButtonBase.js';
import { cn } from '@/utils/cn.js';
import { Eyebrow } from '@/elements/Eyebrow.js';
import { Icon, type IconSource } from '@/elements/Icon.js';

export interface ReaderRailProps<Key extends string> {
  items: readonly { id: Key; icon: IconSource; label: string; count?: number; testId?: string }[];
  active: Key | null;
  onChange: (id: Key | null) => void;
  overlay?: ReactNode;
  footer?: ReactNode;
  testId?: string;
}

export const ReaderRail = <Key extends string>({
  items, active, onChange, overlay, footer, testId,
}: ReaderRailProps<Key>) => (
  <div data-testid={testId} className="relative flex w-11 flex-col border-l border-rule bg-paper">
    {active === null && overlay}
    <div className="pointer-events-none relative z-10 flex flex-1 flex-col items-center gap-1 py-2">
      {items.map(({ id, icon, label, count = 0, testId: itemId }) => (
        <ButtonBase
          key={id}
          data-testid={itemId}
          aria-pressed={active === id}
          onClick={() => { onChange(active === id ? null : id); }}
          className={cn(
            'pointer-events-auto relative flex h-8 w-8 items-center justify-center transition-colors',
            active === id ? 'writer-selected' : 'text-ink-3 hover:text-ink',
          )}
        >
          <span className="sr-only">{label}</span>
          <Icon icon={icon} />
          {count > 0 && (
            <Eyebrow
              tone={active === id ? 'inherit' : 'ink3'}
              data-testid={itemId && `${itemId}-count`}
              className="absolute right-0.5 top-0.5"
            >
              {count}
            </Eyebrow>
          )}
        </ButtonBase>
      ))}
      {footer !== undefined && footer !== null && <div className="pointer-events-auto mt-auto">{footer}</div>}
    </div>
  </div>
);
