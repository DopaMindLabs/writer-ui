import type { ReactNode } from '@/libs/react.js';
import { Label } from '@/elements/Label.js';

interface FormRowLabelProps {
  label: ReactNode;
  hint?: ReactNode;
  htmlFor?: string;
  labelId?: string;
  labelClassName?: string;
  labelTestId?: string;
  hintTestId?: string;
  hintId?: string;
}

export const FormRowLabel = ({
  label,
  hint,
  htmlFor,
  labelId,
  labelClassName,
  labelTestId,
  hintTestId,
  hintId,
}: FormRowLabelProps) => (
  <div className="flex flex-col gap-1">
    <Label
      id={labelId}
      htmlFor={htmlFor}
      data-testid={labelTestId}
      className={labelClassName}
    >
      {label}
    </Label>
    {hint ? (
      <div
        id={hintId}
        data-testid={hintTestId}
        className="text-note-sm leading-snug text-ink-3"
      >
        {hint}
      </div>
    ) : null}
  </div>
);
