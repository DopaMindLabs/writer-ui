import { forwardRef, useId, type HTMLAttributes } from '@/libs/react.js';
import { isAriaDisabled } from '@/elements/activation.js';
import { cn } from '@/utils/cn.js';
import type { RadioOption } from '@/components/RadioRow/RadioRow.types.js';
import { RadioRowOption } from '@/components/RadioRow/RadioRowOption.js';

export type { RadioOption } from '@/components/RadioRow/RadioRow.types.js';

export interface RadioRowProps
  extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
  'data-testid'?: string;
  name: string;
  options: readonly RadioOption[];
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
}

export const RadioRow = forwardRef<HTMLDivElement, RadioRowProps>(
  ({ name, options, value, onChange, disabled, className, ...rest }, ref) => {
    const groupId = useId();
    const testId = rest['data-testid'];

    return (
      <div
        ref={ref}
        role="radiogroup"
        aria-disabled={disabled ? true : undefined}
        className={cn(
          'inline-flex flex-wrap items-center gap-4',
          (disabled === true || isAriaDisabled(rest['aria-disabled'])) && 'opacity-50',
          className,
        )}
        {...rest}
      >
        {options.map((option) => (
          <RadioRowOption
            key={option.value}
            option={option}
            id={`${groupId}-${option.value}`}
            name={name}
            active={option.value === value}
            disabled={disabled}
            ariaDisabled={rest['aria-disabled']}
            optionTestId={testId ? `${testId}-${option.value}` : undefined}
            onChange={onChange}
          />
        ))}
      </div>
    );
  },
);
RadioRow.displayName = 'RadioRow';
