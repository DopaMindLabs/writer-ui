import { useId } from '@/libs/react.js';
import { SettingRow } from './SettingRow.js';
import { TextField } from './TextField.js';

interface TextSettingProps {
  label: string;
  hint: string;
  ariaLabel: string;
  testId?: string;
  value: string;
  onChange: (value: string) => void;
  onCommit: () => void;
  onReset: () => void;
  inputClassName?: string;
}

export const TextSetting = ({
  label,
  hint,
  ariaLabel,
  testId,
  value,
  onChange,
  onCommit,
  onReset,
  inputClassName,
}: TextSettingProps) => {
  const hintId = useId();
  return (
    <SettingRow label={label} hint={hint} hintId={hintId}>
      <TextField
        data-testid={testId}
        value={value}
        onValueChange={onChange}
        onBlur={onCommit}
        onKeyDown={(event) => {
          if (event.nativeEvent.isComposing) return;
          if (event.key === 'Enter') event.currentTarget.blur();
          if (event.key === 'Escape') onReset();
        }}
        aria-label={ariaLabel}
        aria-describedby={hint ? hintId : undefined}
        className={inputClassName}
      />
    </SettingRow>
  );
};
