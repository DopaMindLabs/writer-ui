import { forwardRef, type HTMLAttributes } from 'react';
import { cn } from '@/lib/cn.js';
import { SlotPrimitive } from '@/components/Slot.primitives.js';

export interface TypographyLabelProps
  extends HTMLAttributes<HTMLElement> {
  asChild?: boolean;
}

export const TypographyLabel = forwardRef<
  HTMLParagraphElement,
  TypographyLabelProps
>(
  ({ className, asChild = false, ...props }, ref) => {
    const Comp = asChild ? SlotPrimitive : 'p';
    return (
      <Comp
        ref={ref}
        className={cn('writer-caption', className)}
        {...props}
      />
    );
  },
);
TypographyLabel.displayName = 'TypographyLabel';
