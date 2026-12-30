import { useId, type ReactNode } from '@/libs/react.js';
import { Label } from '@/elements/Label.js';
import { cn } from '@/utils/cn.js';
import { StatusGlyph } from './StatusGlyph.js';
import { describeChild } from './describeChild.js';

export interface LabelledFieldProps {
  label: string;
  error?: string;
  /** One field, such as TextField, TextArea or Select. */
  children: ReactNode;
  className?: string;
}

/** A caption above a field. Use FormRow for a settings page with labels at the side. */
export const LabelledField = ({ label, error, children, className }: LabelledFieldProps) => {
  const errorId = useId();
  return (
    <div className={cn('grid gap-1.5', className)}>
      <Label tone="ink3" weight="regular" className="grid gap-0.5 text-caption">
        {label}
        {describeChild(children, error ? [errorId] : [])}
      </Label>
      {error && <StatusGlyph kind="error" id={errorId} role="alert">{error}</StatusGlyph>}
    </div>
  );
};
