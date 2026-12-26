import { forwardRef, type InputHTMLAttributes } from 'react';
import { cn } from '@/lib/cn.js';

export type InputProps = InputHTMLAttributes<HTMLInputElement>;

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, ...props }, ref) => (
    <input
      ref={ref}
      type={type}
      className={cn('writer-field writer-field-line writer-field-padded flex h-(--writer-control-md) text-field', className)}
      {...props}
    />
  ),
);
Input.displayName = 'Input';
