import { forwardRef, type InputHTMLAttributes } from '@/libs/react.js';
import { TextField } from './TextField.js';

const padDatePart = (value: number): string => String(value).padStart(2, '0');

const toInputValue = (timestamp: number | undefined): string => {
  if (timestamp === undefined) return '';
  const date = new Date(timestamp);
  if (Number.isNaN(date.getTime())) return '';
  const year = String(date.getFullYear()).padStart(4, '0');
  return `${year}-${padDatePart(date.getMonth() + 1)}-${padDatePart(date.getDate())}`;
};

const fromInputValue = (value: string): number | undefined => {
  if (!value) return undefined;
  const parts = value.split('-');
  if (parts.length !== 3) return undefined;
  const [year, month, day] = parts.map(Number);
  // The multi-argument Date constructor maps years 1–99 to 1901–1999.
  const date = new Date(0);
  date.setFullYear(year, month - 1, day);
  date.setHours(0, 0, 0, 0);
  return Number.isNaN(date.getTime()) ? undefined : date.getTime();
};

export interface DateFieldProps
  extends Omit<
    InputHTMLAttributes<HTMLInputElement>,
    'value' | 'onChange' | 'min' | 'max' | 'type'
  > {
  value?: number;
  onChange: (value: number | undefined) => void;
  min?: number;
  max?: number;
  error?: boolean;
}

export const DateField = forwardRef<HTMLInputElement, DateFieldProps>(
  ({ value, onChange, min, max, ...rest }, ref) => {
    return (
      <TextField
        ref={ref}
        type="date"
        value={toInputValue(value)}
        onValueChange={(date) => { onChange(fromInputValue(date)); }}
        min={min !== undefined ? toInputValue(min) : undefined}
        max={max !== undefined ? toInputValue(max) : undefined}
        {...rest}
      />
    );
  },
);
DateField.displayName = 'DateField';
