import { forwardRef } from '@/libs/react.js';
import { cn } from '@/utils/cn.js';
import { isAriaDisabled } from '@/elements/activation.js';
import { Icon } from '@/elements/Icon.js';
import { ChevronDownIcon } from '@/elements/icons/index.js';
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
    const isDisabled = disabled === true || isAriaDisabled(rest['aria-disabled']);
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
            isBaseline && 'writer-field-padded pe-6 text-field',
          )}
          {...rest}
        />
        {showChevron ? (
          <Icon
            icon={ChevronDownIcon}
            className={cn(
              'pointer-events-none absolute end-0',
              isDisabled ? 'text-ink-4' : 'text-ink-3',
            )}
          />
        ) : null}
      </div>
    );
  },
);
Select.displayName = 'Select';
