import { forwardRef, type HTMLAttributes } from '@/libs/react.js';
import { cn } from '@/utils/cn.js';
import { Slot } from '@/libs/radix/Slot.js';

export interface TypographyLabelProps
  extends HTMLAttributes<HTMLElement> {
  asChild?: boolean;
}

export const TypographyLabel = forwardRef<
  HTMLParagraphElement,
  TypographyLabelProps
>(
  ({ className, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'p';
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
