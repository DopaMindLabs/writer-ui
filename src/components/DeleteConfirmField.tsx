import { Label } from './Label.js';
import { editLabelClass } from './editFieldStyles.js';
import { TextField } from './TextField.js';
import { cn } from '@/lib/cn.js';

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
      onChange={(event) => { onChange(event.target.value); }}
      aria-label={label}
      className="text-control"
    />
  </Label>
);
