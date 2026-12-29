import {
  cloneElement,
  forwardRef,
  isValidElement,
  useId,
  type HTMLAttributes,
  type ReactNode,
  type ReactElement,
} from '@/libs/react.js';
import { cn } from '@/utils/cn.js';
import { StatusGlyph } from './StatusGlyph.js';
import { FormRowLabel } from '@/components/FormRow/FormRowLabel.js';

export interface FormRowProps extends HTMLAttributes<HTMLDivElement> {
  label: ReactNode;
  hint?: ReactNode;
  error?: ReactNode;
  htmlFor?: string;
  labelClassName?: string;
}

const describeChild = (
  children: ReactNode,
  ids: string[],
): ReactNode => {
  if (ids.length === 0 || !isValidElement(children)) return children;
  const existing = (children.props as { 'aria-describedby'?: string })[
    'aria-describedby'
  ];
  const describedBy = [existing, ...ids].filter(Boolean).join(' ');
  return cloneElement(
    children as ReactElement<{ 'aria-describedby'?: string }>,
    { 'aria-describedby': describedBy },
  );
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
    const testId = (rest as { 'data-testid'?: string })['data-testid'];
    const labelTestId = testId ? `${testId}-label` : undefined;
    const hintTestId = testId ? `${testId}-hint` : undefined;
    const errorTestId = testId ? `${testId}-error` : undefined;

    const baseId = useId();
    const hintId = hint ? `${baseId}-hint` : undefined;
    const errorId = error ? `${baseId}-error` : undefined;
    const describedIds = [hintId, errorId].filter(
      (id): id is string => Boolean(id),
    );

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
          htmlFor={htmlFor}
          labelClassName={labelClassName}
          labelTestId={labelTestId}
          hintTestId={hintTestId}
          hintId={hintId}
        />
        <div className="flex flex-col gap-1.5">
          <div>{describeChild(children, describedIds)}</div>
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
