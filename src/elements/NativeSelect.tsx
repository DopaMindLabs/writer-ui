import { forwardRef, type SelectHTMLAttributes } from '@/libs/react.js';
import { getFieldProps, type FieldOptions } from './fieldProps.js';
import { editInputClass } from './editFieldStyles.js';
import { cn } from '@/utils/cn.js';

export interface SelectOption {
  value: string;
  label: string;
}

export interface NativeSelectProps extends SelectHTMLAttributes<HTMLSelectElement>, FieldOptions {
  options: readonly SelectOption[];
  placeholder?: string;
  variant?: 'edit' | 'compact';
}

export const NativeSelect = forwardRef<HTMLSelectElement, NativeSelectProps>(
  ({ options, placeholder, variant, className, ...props }, ref) => (
    <select
      ref={ref}
      className={variant ? cn(
        editInputClass,
        variant === 'compact' && 'inline-block w-auto py-0.5 text-caption',
        className,
      ) : className}
      {...getFieldProps(props, 'choice')}
    >
      {placeholder !== undefined && <option value="" disabled>{placeholder}</option>}
      {options.map(({ value, label }) => <option key={value} value={value}>{label}</option>)}
    </select>
  ),
);
NativeSelect.displayName = 'NativeSelect';
