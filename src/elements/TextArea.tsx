import { forwardRef, type TextareaHTMLAttributes } from '@/libs/react.js';
import { cn } from '@/utils/cn.js';
import { getFieldProps, type FieldOptions } from './fieldProps.js';

export interface TextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement>, FieldOptions {
  variant?: 'framed' | 'bare' | null;
}

export const TextArea = forwardRef<HTMLTextAreaElement, TextAreaProps>(
  ({ className, rows = 4, variant = 'framed', ...props }, ref) => (
    <textarea
      ref={ref}
      rows={rows}
      className={cn('writer-field text-body', variant === 'framed' && 'writer-field-frame', className)}
      {...getFieldProps(props)}
    />
  ),
);
TextArea.displayName = 'TextArea';
