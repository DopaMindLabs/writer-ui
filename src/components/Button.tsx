import { forwardRef, type ButtonHTMLAttributes } from 'react';
import { type VariantProps } from '@/lib/variants.js';
import { cn } from '@/lib/cn.js';
import { buttonRecipe } from './Button.recipe.js';
import { SlotPrimitive } from './Slot.primitives.js';
import { ButtonBase } from './ButtonBase.js';

export { ButtonBase } from './ButtonBase.js';
export type { ButtonKind, ButtonSize } from './Button.recipe.js';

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
