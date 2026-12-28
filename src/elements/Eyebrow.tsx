import { forwardRef, type HTMLAttributes } from '@/libs/react.js';
import { cn } from '@/utils/cn.js';
import { eyebrowRecipe, type EyebrowVariantProps } from './Eyebrow.recipe.js';
import { Slot } from '@/libs/radix/Slot.js';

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
