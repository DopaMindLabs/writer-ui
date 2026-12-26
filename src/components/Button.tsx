import { forwardRef, type ButtonHTMLAttributes } from 'react';
import { type VariantProps } from '../lib/variants.js';
import { cn } from '../lib/cn.js';
import { buttonRecipe } from './Button.recipe.js';
import { SlotPrimitive } from './slot.primitives.js';

export type { ButtonKind, ButtonSize } from './Button.recipe.js';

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

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonRecipe> {
  asChild?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, kind, size, asChild = false, type, ...props }, ref) => {
    const Comp = asChild ? SlotPrimitive : ButtonBase;
    return (
      <Comp
        ref={ref}
        type={asChild ? undefined : type}
        className={cn(buttonRecipe({ kind, size }), className)}
        {...props}
      />
    );
  },
);
Button.displayName = 'Button';
