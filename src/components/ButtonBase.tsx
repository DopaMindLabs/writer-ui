import { forwardRef, type ButtonHTMLAttributes } from 'react';
import { cn } from '@/lib/cn.js';

// Use for layouts like cards or canvas controls that need their own geometry.
export const ButtonBase = forwardRef<HTMLButtonElement, ButtonHTMLAttributes<HTMLButtonElement>>(
  ({ type = 'button', className, onClick, ...props }, ref) => {
    const disabled = props['aria-disabled'] === true || props['aria-disabled'] === 'true';
    return (
      <button
        ref={ref}
        type={type}
        className={cn('focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ink', className)}
        onClick={disabled ? (event) => { event.preventDefault(); event.stopPropagation(); } : onClick}
        {...props}
      />
    );
  },
);
ButtonBase.displayName = 'ButtonBase';
