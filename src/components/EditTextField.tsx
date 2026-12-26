import { cn } from '../lib/cn.js';
import { Label } from './Label.js';
import { editLabelClass, editInputClass } from './editFieldStyles.js';

interface EditTextFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  testId?: string;
  className?: string;
  mono?: boolean;
  numeric?: boolean;
  autoFocus?: boolean;
}

export const EditTextField = ({
  label,
  value,
  onChange,
  testId,
  className,
  mono = false,
  numeric = false,
  autoFocus = false,
}: EditTextFieldProps) => {
  return (
    <Label tone="ink3" weight="regular" className={cn(editLabelClass, className)}>
      {label}
      <input
        type="text"
        inputMode={numeric ? 'numeric' : undefined}
        pattern={numeric ? '[0-9]*' : undefined}
        value={value}
        onChange={(e) => { onChange(e.target.value); }}
        className={cn(editInputClass, mono && 'font-mono')}
        autoFocus={autoFocus}
        aria-label={label}
        data-testid={testId}
      />
    </Label>
  );
};
