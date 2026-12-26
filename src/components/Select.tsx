import { forwardRef, type SelectHTMLAttributes } from 'react';
import { ChevronDown } from '@/icons/index.js';
import { cn } from '@/lib/cn.js';
import { NativeSelect, type SelectOption } from './NativeSelect.js';

export { NativeSelect, type SelectOption } from './NativeSelect.js';

export type SelectVariant = 'baseline' | 'bare';

export interface SelectProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'size'> {
  variant?: SelectVariant | null;
  options: readonly SelectOption[];
  error?: boolean;
  hideChevron?: boolean;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  (
    { className, options, variant = 'baseline', disabled, error, hideChevron, ...rest },
    ref,
  ) => {
    const isBaseline = variant === 'baseline';
    const showChevron = !hideChevron && isBaseline;

    return (
      <div
        className={cn(
          'relative flex w-full items-center',
          isBaseline && 'writer-field-line',
          className,
        )}
      >
        <NativeSelect
          ref={ref}
          options={options}
          disabled={disabled}
          aria-invalid={error ? true : undefined}
          className={cn(
            'writer-field appearance-none leading-tight',
            isBaseline && 'writer-field-padded pr-6 text-field',
          )}
          {...rest}
        />
        {showChevron ? (
          <ChevronDown
            className={cn(
              'pointer-events-none absolute right-0 h-3.5 w-3.5',
              disabled ? 'text-ink-4' : 'text-ink-3',
            )}
            aria-hidden
          />
        ) : null}
      </div>
    );
  },
);
Select.displayName = 'Select';
