import { cloneElement, useId, type AriaAttributes, type ReactElement } from '@/libs/react.js';
import { Label } from '@/elements/Label.js';
import { cn } from '@/utils/cn.js';
import { StatusGlyph } from './StatusGlyph.js';

export interface LabelledFieldProps {
  label: string;
  error?: string;
  /** One field that forwards its id and ARIA attributes to the input. */
  children: ReactElement<AriaAttributes & { id?: string }>;
  className?: string;
}

/** A caption above a field. Use FormRow for a settings page with labels at the side. */
export const LabelledField = ({ label, error, children, className }: LabelledFieldProps) => {
  const baseId = useId();
  const fieldId = children.props.id ?? baseId;
  const errorId = `${baseId}-error`;
  const field = cloneElement(children, {
    id: fieldId,
    ...(error && {
      'aria-invalid': true,
      'aria-describedby': [children.props['aria-describedby'], errorId].filter(Boolean).join(' '),
    }),
  });
  return (
    <div className={cn('grid gap-1.5', className)}>
      <div className="grid gap-0.5">
        <Label htmlFor={fieldId} tone="ink3" weight="regular" className="text-caption">
          {label}
        </Label>
        {field}
      </div>
      {error && <StatusGlyph kind="error" id={errorId} role="alert">{error}</StatusGlyph>}
    </div>
  );
};
