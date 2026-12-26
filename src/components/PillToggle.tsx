import { forwardRef, type ButtonHTMLAttributes } from 'react';
import { cn } from '@/lib/cn.js';

export type PillToggleSize = 'sm' | 'md';

export interface PillToggleProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onChange'> {
  on: boolean;
  onToggle: () => void;
  label: string;
  /** `sm` (default) is the compact popover switch; `md` fills a ≥44 px touch row. */
  size?: PillToggleSize;
}

export const PillToggle = forwardRef<HTMLButtonElement, PillToggleProps>(
  ({ on, onToggle, label, size = 'sm', className, type, ...rest }, ref) => (
    <button
      ref={ref}
      type={type ?? 'button'}
      role="switch"
      aria-checked={on}
      aria-label={label}
      onClick={onToggle}
      className={cn(
        'writer-toggle writer-focus-ring',
        size === 'md' && 'writer-toggle-md',
        className,
      )}
      {...rest}
    >
      <span aria-hidden className="writer-toggle-thumb" />
    </button>
  ),
);
PillToggle.displayName = 'PillToggle';
