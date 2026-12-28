import { forwardRef, type InputHTMLAttributes } from 'react';
import { cn } from '@/lib/cn.js';
import { editInputClass } from './editFieldStyles.js';

export interface TextFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  variant?: 'baseline' | 'bare' | 'edit' | null;
  error?: boolean;
}

export const TextField = forwardRef<HTMLInputElement, TextFieldProps>(
  ({ className, type = 'text', variant = 'baseline', error, ...props }, ref) => (
    <input
      ref={ref}
      type={type}
      aria-invalid={error ? true : undefined}
      className={cn(
        variant === 'edit' ? editInputClass : 'writer-field text-field leading-tight',
        variant === 'baseline' && 'writer-field-line writer-field-padded',
        className,
      )}
      {...props}
    />
  ),
);
TextField.displayName = 'TextField';
