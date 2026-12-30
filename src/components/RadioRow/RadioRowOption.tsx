import type { AriaAttributes } from '@/libs/react.js';
import { isAriaDisabled } from '@/elements/activation.js';
import { cn } from '@/utils/cn.js';
import { InputBase } from '@/elements/InputBase.js';
import { Label } from '@/elements/Label.js';
import type { RadioOption } from './RadioRow.types.js';

interface RadioRowOptionProps {
  option: RadioOption;
  id: string;
  name: string;
  active: boolean;
  disabled?: boolean;
  ariaDisabled?: AriaAttributes['aria-disabled'];
  optionTestId?: string;
  onChange: (value: string) => void;
}

export const RadioRowOption = ({
  option,
  id,
  name,
  active,
  disabled,
  ariaDisabled,
  optionTestId,
  onChange,
}: RadioRowOptionProps) => {
  return (
    <Label
      variant="secondary"
      htmlFor={id}
      data-testid={optionTestId ? `${optionTestId}-label` : undefined}
      className={cn(
        'inline-flex items-center gap-2',
        disabled || isAriaDisabled(ariaDisabled) ? 'cursor-not-allowed' : 'cursor-pointer',
      )}
    >
      <InputBase
        id={id}
        type="radio"
        name={name}
        value={option.value}
        checked={active}
        disabled={disabled}
        aria-disabled={ariaDisabled}
        onChange={(event) => {
          if (event.target.checked) onChange(option.value);
        }}
        data-testid={optionTestId}
        className="peer sr-only"
      />
      <span
        aria-hidden
        className={cn(
          'relative inline-flex size-3.5 shrink-0 items-center justify-center rounded-full border writer-transition',
          active ? 'border-(--writer-action-bg)' : 'border-ink-3',
          'peer-focus-visible:ring-(length:--focus-ring-width) peer-focus-visible:ring-ink',
        )}
      >
        {active && <span className="size-1.5 rounded-full bg-(--writer-action-bg)" />}
      </span>
      <span>{option.label}</span>
    </Label>
  );
};
