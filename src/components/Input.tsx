import { forwardRef, type InputHTMLAttributes } from 'react';
import { cn } from '@/lib/cn.js';
import { TextField } from './TextField.js';

export type InputProps = InputHTMLAttributes<HTMLInputElement>;

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, ...props }, ref) => (
    <TextField
      ref={ref}
      className={cn('flex h-(--writer-control-md) leading-[inherit]', className)}
      {...props}
    />
  ),
);
Input.displayName = 'Input';
