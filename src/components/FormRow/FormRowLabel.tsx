import type { ReactNode } from 'react';
import { cn } from '../../lib/cn.js';

interface FormRowLabelProps {
  label: ReactNode;
  hint?: ReactNode;
  htmlFor?: string;
  labelClassName?: string;
  labelTestId?: string;
  hintTestId?: string;
}

interface FormRowLabelExtra {
  hintId?: string;
}

export const FormRowLabel = ({
  label,
  hint,
  htmlFor,
  labelClassName,
  labelTestId,
  hintTestId,
  hintId,
}: FormRowLabelProps & FormRowLabelExtra) => (
  <div className="flex flex-col gap-1">
    <label
      htmlFor={htmlFor}
      data-testid={labelTestId}
      className={cn(
        'font-sans text-[13px] font-medium leading-tight text-ink',
        labelClassName,
      )}
    >
      {label}
    </label>
    {hint ? (
      <div
        id={hintId}
        data-testid={hintTestId}
        className="font-serif text-[12px] italic leading-snug text-ink-3"
      >
        {hint}
      </div>
    ) : null}
  </div>
);
