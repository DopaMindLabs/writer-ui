import type { AriaAttributes } from '@/libs/react.js';
import { cn } from '@/utils/cn.js';
import { Icon, type IconSource } from '@/elements/Icon.js';
import { Chip } from './Chip.js';

export interface ChipGroupOption<Value extends string | number> {
  label: string;
  value: Value;
  icon?: IconSource;
  /** A square of this colour before the label. */
  colour?: string;
}

export interface ChipGroupProps<Value extends string | number> extends AriaAttributes {
  id?: string;
  options: readonly ChipGroupOption<Value>[];
  /** The chosen value, or a list when several can be on. */
  value: Value | readonly Value[];
  /** Reports the chip that was pressed. */
  onChange?: (value: Value) => void;
  label?: string;
  className?: string;
}

export const ChipGroup = <Value extends string | number>({
  options, value, onChange, label, className, ...props
}: ChipGroupProps<Value>) => (
  <div
    {...props}
    role="group"
    aria-label={label ?? props['aria-label']}
    className={cn('flex flex-wrap gap-1.5', className)}
  >
    {options.map((option) => (
      <Chip
        key={option.value}
        active={Array.isArray(value) ? value.includes(option.value) : option.value === value}
        aria-disabled={props['aria-disabled']}
        className={option.icon || option.colour ? 'gap-2' : undefined}
        onClick={() => onChange?.(option.value)}
      >
        {option.icon && <Icon icon={option.icon} />}
        {option.colour && (
          <span aria-hidden className="size-3.5 border border-current/20" style={{ backgroundColor: option.colour }} />
        )}
        {option.label}
      </Chip>
    ))}
  </div>
);
