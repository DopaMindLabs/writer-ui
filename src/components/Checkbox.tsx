import {
  forwardRef,
  useId,
  type InputHTMLAttributes,
  type ReactNode,
} from 'react';
import { Check } from '@/icons/index.js';
import { cn } from '@/lib/cn.js';
import { InputBase } from '@/elements/InputBase.js';
import { Label } from '@/elements/Label.js';

export interface CheckboxProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  label?: ReactNode;
  labelClassName?: string;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  (
    {
      className,
      labelClassName,
      label,
      id,
      checked,
      defaultChecked,
      disabled,
      ...rest
    },
    ref,
  ) => {
    const autoId = useId();
    const inputId = id ?? (label !== undefined ? autoId : undefined);
    const testId = (rest as { 'data-testid'?: string })['data-testid'];
    const boxTestId = testId ? `${testId}-box` : undefined;

    return (
      <span
        className={cn(
          'inline-flex items-center gap-2',
          disabled && 'opacity-50',
          className,
        )}
      >
        <span className="relative inline-flex size-3.5 shrink-0 items-center justify-center">
          <InputBase
            ref={ref}
            id={inputId}
            type="checkbox"
            checked={checked}
            defaultChecked={defaultChecked}
            disabled={disabled}
            className="peer writer-checkbox writer-focus-ring"
            {...rest}
          />
          <Check
            data-testid={boxTestId}
            className="writer-checkmark"
            aria-hidden
          />
        </span>
        {label !== undefined ? (
          <Label
            variant="secondary"
            htmlFor={inputId}
            className={cn(
              disabled ? 'cursor-not-allowed' : 'cursor-pointer',
              labelClassName,
            )}
          >
            {label}
          </Label>
        ) : null}
      </span>
    );
  },
);
Checkbox.displayName = 'Checkbox';
