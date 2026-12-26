import { forwardRef, type HTMLAttributes } from 'react';
import { cva, type VariantProps } from '@/lib/variants.js';
import { cn } from '@/lib/cn.js';

const typographyH1Variants = cva('text-ink', {
  variants: {
    variant: {
      display: 'text-display',
      page: 'text-page-title',
      section: 'text-section-title',
      compact: 'text-title',
      simple: 'font-serif text-3xl font-normal tracking-tight',
    },
  },
  defaultVariants: { variant: 'display' },
});

export interface TypographyH1Props
  extends HTMLAttributes<HTMLHeadingElement>,
    VariantProps<typeof typographyH1Variants> {}

export const TypographyH1 = forwardRef<HTMLHeadingElement, TypographyH1Props>(
  ({ className, variant, ...props }, ref) => (
    <h1
      ref={ref}
      className={cn(typographyH1Variants({ variant }), className)}
      {...props}
    />
  ),
);
TypographyH1.displayName = 'TypographyH1';
