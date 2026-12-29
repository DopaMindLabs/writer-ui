import { Label } from '@/elements/Label.js';
import { editLabelClass } from '@/elements/editFieldStyles.js';
import { TextField } from './TextField.js';
import { cn } from '@/utils/cn.js';

interface DeleteConfirmFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  testId?: string;
}

export const DeleteConfirmField = ({
  label,
  value,
  onChange,
  testId,
}: DeleteConfirmFieldProps) => (
  <Label
    tone="ink3"
    weight="regular"
    className={cn(editLabelClass, 'gap-2')}
  >
    {label}
    <TextField
      data-testid={testId}
      value={value}
      onValueChange={onChange}
      aria-label={label}
      className="text-control"
    />
  </Label>
);
