import {
  Fragment,
  cloneElement,
  forwardRef,
  isValidElement,
  useId,
  type AriaAttributes,
  type HTMLAttributes,
  type ReactElement,
  type ReactNode,
} from '@/libs/react.js';
import { cn } from '@/utils/cn.js';
import { StatusGlyph } from './StatusGlyph.js';
import { FormRowLabel } from '@/components/FormRow/FormRowLabel.js';

export interface FormRowProps extends HTMLAttributes<HTMLDivElement> {
  'data-testid'?: string;
  label: ReactNode;
  hint?: ReactNode;
  error?: ReactNode;
  htmlFor?: string;
  labelClassName?: string;
}

interface FieldProps extends AriaAttributes {
  children?: ReactNode;
  id?: string;
  label?: ReactNode;
}

interface RowIds {
  fieldId: string;
  labelId: string;
  hintId?: string;
  errorId?: string;
}

const getDirectField = (children: ReactNode, htmlFor?: string) => {
  if (!isValidElement<FieldProps>(children) || children.type === Fragment) return;
  const { id, children: content } = children.props;
  // An explicit target can belong to a nested field. Never copy its ID onto a wrapper.
  if (htmlFor && id !== htmlFor && (id || content !== undefined)) return;
  return children;
};

const connectField = (field: ReactElement<FieldProps>, ids: RowIds) => {
  const { fieldId, labelId, hintId, errorId } = ids;
  const { props } = field;
  const descriptions = [props['aria-describedby'], hintId, errorId].filter(Boolean);
  return cloneElement(field, {
    id: fieldId,
    // A group such as RadioRow cannot be named by a native label alone.
    ...(!props.label && !props['aria-label'] && !props['aria-labelledby'] && {
      'aria-labelledby': labelId,
    }),
    ...(errorId && { 'aria-invalid': props['aria-invalid'] ?? true }),
    ...(descriptions.length > 0 && { 'aria-describedby': descriptions.join(' ') }),
  });
};

export const FormRow = forwardRef<HTMLDivElement, FormRowProps>(
  (
    {
      label,
      hint,
      error,
      htmlFor,
      labelClassName,
      className,
      children,
      ...rest
    },
    ref,
  ) => {
    const testId = rest['data-testid'];
    const labelTestId = testId ? `${testId}-label` : undefined;
    const hintTestId = testId ? `${testId}-hint` : undefined;
    const errorTestId = testId ? `${testId}-error` : undefined;

    const baseId = useId();
    const hintId = hint ? `${baseId}-hint` : undefined;
    const errorId = error ? `${baseId}-error` : undefined;
    const labelId = `${baseId}-label`;
    const field = getDirectField(children, htmlFor);
    const fieldId = htmlFor ?? field?.props.id ?? `${baseId}-field`;

    return (
      <div
        ref={ref}
        className={cn(
          'grid grid-cols-1 items-start gap-1 border-b border-rule-s py-3 md:grid-cols-[200px_1fr] md:gap-6',
          className,
        )}
        {...rest}
      >
        <FormRowLabel
          label={label}
          hint={hint}
          htmlFor={fieldId}
          labelId={labelId}
          labelClassName={labelClassName}
          labelTestId={labelTestId}
          hintTestId={hintTestId}
          hintId={hintId}
        />
        <div className="flex min-w-0 flex-col gap-1.5">
          <div>
            {field ? connectField(field, { fieldId, labelId, hintId, errorId }) : children}
          </div>
          {error ? (
            <StatusGlyph kind="error" id={errorId} data-testid={errorTestId} role="alert">
              {error}
            </StatusGlyph>
          ) : null}
        </div>
      </div>
    );
  },
);
FormRow.displayName = 'FormRow';
