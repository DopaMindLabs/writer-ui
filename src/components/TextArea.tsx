import { forwardRef, type TextareaHTMLAttributes } from 'react';
import { cn } from '@/lib/cn.js';

export interface TextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  variant?: 'framed' | 'bare' | null;
  error?: boolean;
}

export const TextArea = forwardRef<HTMLTextAreaElement, TextAreaProps>(
  ({ className, rows = 4, variant = 'framed', error, ...props }, ref) => (
    <textarea
      ref={ref}
      rows={rows}
      aria-invalid={error ? true : undefined}
      className={cn('writer-field text-body', variant === 'framed' && 'writer-field-frame', className)}
      {...props}
    />
  ),
);
TextArea.displayName = 'TextArea';
