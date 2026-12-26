import { forwardRef, type SelectHTMLAttributes } from 'react';
import { editInputClass } from './editFieldStyles.js';
import { cn } from '@/lib/cn.js';

export interface SelectOption {
  value: string;
  label: string;
}

interface NativeSelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  options: readonly SelectOption[];
  placeholder?: string;
  onValueChange?: (value: string) => void;
  variant?: 'edit' | 'compact';
}

export const NativeSelect = forwardRef<HTMLSelectElement, NativeSelectProps>(
  ({ options, placeholder, onValueChange, onChange, variant, className, ...props }, ref) => (
    <select
      ref={ref}
      className={variant ? cn(
        editInputClass,
        variant === 'compact' && 'inline-block w-auto py-0.5 text-caption',
        className,
      ) : className}
      onChange={(event) => {
        onChange?.(event);
        onValueChange?.(event.currentTarget.value);
      }}
      {...props}
    >
      {placeholder !== undefined && <option value="" disabled>{placeholder}</option>}
      {options.map(({ value, label }) => <option key={value} value={value}>{label}</option>)}
    </select>
  ),
);
NativeSelect.displayName = 'NativeSelect';
