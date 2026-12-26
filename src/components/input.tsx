import { forwardRef, type InputHTMLAttributes } from 'react';
import { cn } from '@/lib/cn.js';

export type InputProps = InputHTMLAttributes<HTMLInputElement>;

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, ...props }, ref) => (
    <input
      ref={ref}
      type={type}
      className={cn(
        'flex h-9 w-full border-0 border-b border-rule bg-transparent px-0 py-1.5 font-sans text-[14px] text-ink transition-colors placeholder:text-ink-4 focus:border-ink focus-visible:outline-none disabled:cursor-not-allowed disabled:bg-paper-2 disabled:text-ink-4',
        className,
      )}
      {...props}
    />
  ),
);
Input.displayName = 'Input';
