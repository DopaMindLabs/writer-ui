import { forwardRef, type SelectHTMLAttributes } from 'react';
import { ChevronDown } from '@/icons/index.js';
import { cva, type VariantProps } from '@/lib/variants.js';
import { cn } from '@/lib/cn.js';
import { NativeSelect, type SelectOption } from './NativeSelect.js';

export { NativeSelect, type SelectOption } from './NativeSelect.js';

export type SelectVariant = 'baseline' | 'bare';

const selectRecipe = cva(
  'block w-full appearance-none border-0 bg-transparent leading-tight text-ink outline-none disabled:cursor-not-allowed',
  {
    variants: {
      variant: {
        baseline: 'pl-0 pr-6 py-1.5 text-field',
        bare: 'p-0',
      },
      tone: {
        rest: '',
        error: '',
        disabled: 'text-ink-4',
      },
    },
    defaultVariants: { variant: 'baseline', tone: 'rest' },
  },
);

type SelectRecipeVariants = VariantProps<typeof selectRecipe>;

export interface SelectProps
  extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'size'>,
    Omit<SelectRecipeVariants, 'tone'> {
  options: readonly SelectOption[];
  error?: boolean;
  hideChevron?: boolean;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  (
    { className, options, variant = 'baseline', disabled, error, hideChevron, ...rest },
    ref,
  ) => {
    const tone = disabled ? 'disabled' : error ? 'error' : 'rest';
    const isBaseline = variant === 'baseline';
    const wrapperBorder = isBaseline
      ? error
        ? 'border-b border-danger-base'
        : 'border-b border-rule focus-within:border-ink'
      : '';
    const wrapperBg = disabled && isBaseline ? 'bg-paper-2' : '';
    const showChevron = !hideChevron && isBaseline;

    return (
      <div
        className={cn(
          'group relative flex w-full items-center transition-colors',
          wrapperBorder,
          wrapperBg,
          className,
        )}
      >
        <NativeSelect
          ref={ref}
          options={options}
          disabled={disabled}
          aria-invalid={error ? true : undefined}
          className={selectRecipe({ variant, tone })}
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
