import type { AriaAttributes } from '@/libs/react.js';
import { cn } from '@/utils/cn.js';
import { Chip } from './Chip.js';

export interface ChipGroupOption<Value extends string | number> {
  label: string;
  value: Value;
}

export interface ChipGroupProps<Value extends string | number> extends AriaAttributes {
  id?: string;
  options: readonly ChipGroupOption<Value>[];
  value: Value;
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
        active={option.value === value}
        aria-disabled={props['aria-disabled']}
        onClick={() => onChange?.(option.value)}
      >
        {option.label}
      </Chip>
    ))}
  </div>
);
