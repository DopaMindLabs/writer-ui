import { forwardRef, type HTMLAttributes } from 'react';
import { cva, type VariantProps } from '@/lib/variants.js';
import { cn } from '@/lib/cn.js';

const heading2Recipe = cva('text-ink', {
  variants: {
    variant: {
      default: 'text-heading',
    },
  },
  defaultVariants: { variant: 'default' },
});

export interface TypographyH2Props
  extends HTMLAttributes<HTMLHeadingElement>,
    VariantProps<typeof heading2Recipe> {}

export const TypographyH2 = forwardRef<HTMLHeadingElement, TypographyH2Props>(
  ({ className, variant, ...props }, ref) => (
    <h2
      ref={ref}
      className={cn(heading2Recipe({ variant }), className)}
      {...props}
    />
  ),
);
TypographyH2.displayName = 'TypographyH2';
