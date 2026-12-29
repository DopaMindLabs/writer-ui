import { forwardRef, type ButtonHTMLAttributes } from '@/libs/react.js';
import { cn } from '@/utils/cn.js';
import { ButtonBase } from '@/elements/ButtonBase.js';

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
  ({ on, onToggle, label, size = 'sm', className, ...rest }, ref) => (
    <ButtonBase
      ref={ref}
      role="switch"
      aria-checked={on}
      aria-label={label}
      onClick={onToggle}
      className={cn(
        'writer-toggle',
        size === 'md' && 'writer-toggle-md',
        className,
      )}
      {...rest}
    >
      <span aria-hidden className="writer-toggle-thumb" />
    </ButtonBase>
  ),
);
PillToggle.displayName = 'PillToggle';
