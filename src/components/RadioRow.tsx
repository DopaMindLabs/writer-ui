import { forwardRef, useId, type HTMLAttributes } from '@/libs/react.js';
import { cn } from '@/utils/cn.js';
import type { RadioOption } from '@/components/RadioRow/RadioRow.types.js';
import { RadioRowOption } from '@/components/RadioRow/RadioRowOption.js';

export type { RadioOption } from '@/components/RadioRow/RadioRow.types.js';

export interface RadioRowProps
  extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
  name: string;
  options: readonly RadioOption[];
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
}

export const RadioRow = forwardRef<HTMLDivElement, RadioRowProps>(
  ({ name, options, value, onChange, disabled, className, ...rest }, ref) => {
    const groupId = useId();
    const testId = (rest as { 'data-testid'?: string })['data-testid'];

    return (
      <div
        ref={ref}
        role="radiogroup"
        aria-disabled={disabled ? true : undefined}
        className={cn(
          'inline-flex items-center gap-4',
          disabled && 'opacity-50',
          className,
        )}
        {...rest}
      >
        {options.map((opt) => (
          <RadioRowOption
            key={opt.value}
            option={opt}
            id={`${groupId}-${opt.value}`}
            name={name}
            active={opt.value === value}
            disabled={disabled}
            ariaDisabled={rest['aria-disabled']}
            optionTestId={testId ? `${testId}-${opt.value}` : undefined}
            onChange={onChange}
          />
        ))}
      </div>
    );
  },
);
RadioRow.displayName = 'RadioRow';
