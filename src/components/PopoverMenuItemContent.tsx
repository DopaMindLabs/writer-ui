import { cn } from '@/lib/cn.js';
import type { PopoverMenuItemProps } from './PopoverMenuItem.types.js';

export const PopoverMenuItemContent = ({
  children,
  badge,
  kbd,
  danger,
  muted,
  disabled,
  testId,
}: Omit<PopoverMenuItemProps, 'href' | 'onClick'>) => (
  <span
    className={cn(
      'flex w-full items-center gap-2 px-3.5 py-1.5 font-sans text-[13px]',
      danger ? 'text-ink' : 'text-ink-2',
      muted && 'text-ink-3',
      disabled
        ? 'cursor-not-allowed text-ink-4'
        : 'cursor-pointer hover:bg-paper-2 hover:text-ink',
    )}
  >
    <span className="flex-1 text-left">{children}</span>
    {badge !== undefined && (
      <span
        data-testid={testId ? `${testId}-badge` : undefined}
        className="font-sans text-[12px] text-ink-3"
      >
        {badge}
      </span>
    )}
    {kbd && <span className="font-sans text-[12px] text-ink-3">{kbd}</span>}
  </span>
);
