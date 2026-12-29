import { forwardRef } from '@/libs/react.js';
import { cn } from '@/utils/cn.js';
import type { InputBaseProps } from '@/elements/InputBase.js';
import { TextField } from './TextField.js';

export type InputProps = InputBaseProps;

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
