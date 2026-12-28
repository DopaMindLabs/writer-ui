import { forwardRef } from 'react';
import { ChevronDown } from '@/icons/index.js';
import { cn } from '@/lib/cn.js';
import { NativeSelect, type NativeSelectProps } from '@/elements/NativeSelect.js';

export type SelectVariant = 'baseline' | 'bare';

export interface SelectProps extends Omit<NativeSelectProps, 'variant' | 'size' | 'placeholder'> {
  variant?: SelectVariant | null;
  hideChevron?: boolean;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  (
    { className, options, variant = 'baseline', disabled, hideChevron, ...rest },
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
