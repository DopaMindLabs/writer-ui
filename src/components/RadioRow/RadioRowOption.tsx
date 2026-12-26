import { cn } from '../../lib/cn.js';
import type { RadioOption } from './RadioRow.types.js';

interface RadioRowOptionProps {
  option: RadioOption;
  id: string;
  name: string;
  active: boolean;
  disabled?: boolean;
  optionTestId?: string;
  onChange: (value: string) => void;
}

export const RadioRowOption = ({
  option,
  id,
  name,
  active,
  disabled,
  optionTestId,
  onChange,
}: RadioRowOptionProps) => {
  return (
    <label
      htmlFor={id}
      data-testid={optionTestId ? `${optionTestId}-label` : undefined}
      className={cn(
        'inline-flex cursor-pointer items-center gap-2 text-[13px] text-ink-2',
        disabled && 'cursor-not-allowed',
      )}
    >
      <input
        id={id}
        type="radio"
        name={name}
        value={option.value}
        checked={active}
        disabled={disabled}
        onChange={(e) => {
          if (e.target.checked) onChange(option.value);
        }}
        data-testid={optionTestId}
        className="peer sr-only"
      />
      <span
        aria-hidden
        className={cn(
          'relative inline-flex h-[14px] w-[14px] shrink-0 items-center justify-center rounded-full border transition-colors',
          active ? 'border-ink' : 'border-ink-3',
          'peer-focus-visible:ring-1 peer-focus-visible:ring-ink',
        )}
      >
        {active && <span className="h-[6px] w-[6px] rounded-full bg-ink" />}
      </span>
      <span>{option.label}</span>
    </label>
  );
};
