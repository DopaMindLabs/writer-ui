import { forwardRef, type HTMLAttributes } from '@/libs/react.js';
import { cva, type VariantProps } from '@/libs/variants.js';
import { cn } from '@/utils/cn.js';

const heading1Recipe = cva('text-ink', {
  variants: {
    variant: {
      display: 'text-display',
      page: 'text-page-title',
      section: 'text-section-title',
      compact: 'text-title',
      simple: 'text-simple-title',
    },
  },
  defaultVariants: { variant: 'display' },
});

export interface TypographyH1Props
  extends HTMLAttributes<HTMLHeadingElement>,
    VariantProps<typeof heading1Recipe> {}

export const TypographyH1 = forwardRef<HTMLHeadingElement, TypographyH1Props>(
  ({ className, variant, ...props }, ref) => (
    <h1
      ref={ref}
      className={cn(heading1Recipe({ variant }), className)}
      {...props}
    />
  ),
);
TypographyH1.displayName = 'TypographyH1';
