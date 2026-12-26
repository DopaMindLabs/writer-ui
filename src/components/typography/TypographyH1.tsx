import { forwardRef, type HTMLAttributes } from 'react';
import { cva, type VariantProps } from '@/lib/variants.js';
import { cn } from '@/lib/cn.js';

const typographyH1Variants = cva('font-serif font-normal tracking-tight text-ink', {
  variants: {
    variant: {
      display: 'text-4xl leading-[1.05] md:text-6xl md:tracking-[-1.2px]',
      page: 'text-3xl leading-[1.05] md:text-5xl',
      section: 'text-[32px] leading-tight',
      compact: 'text-[22px]',
      simple: 'text-3xl',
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
