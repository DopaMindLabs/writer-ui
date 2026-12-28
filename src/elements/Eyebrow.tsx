import { forwardRef, type HTMLAttributes } from 'react';
import { cn } from '@/lib/cn.js';
import { eyebrowRecipe, type EyebrowVariantProps } from './Eyebrow.recipe.js';
import { Slot } from '@/radix/Slot.js';

export interface EyebrowProps
  extends HTMLAttributes<HTMLDivElement>,
    EyebrowVariantProps {
  asChild?: boolean;
}

export const Eyebrow = forwardRef<HTMLDivElement, EyebrowProps>(
  ({ className, tone, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'div';
    return (
      <Comp
        ref={ref}
        className={cn(eyebrowRecipe({ tone }), className)}
        {...props}
      />
    );
  },
);
Eyebrow.displayName = 'Eyebrow';
