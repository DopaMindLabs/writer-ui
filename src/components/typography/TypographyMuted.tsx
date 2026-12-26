import { forwardRef, type HTMLAttributes } from 'react';
import { cva, type VariantProps } from '@/lib/variants.js';
import { cn } from '@/lib/cn.js';

const typographyMutedVariants = cva('font-sans text-ink-3', {
  variants: {
    variant: {
      default: 'text-sm',
      xs: 'text-xs',
    },
  },
  defaultVariants: { variant: 'default' },
});

export interface TypographyMutedProps
  extends HTMLAttributes<HTMLParagraphElement>,
    VariantProps<typeof typographyMutedVariants> {}

export const TypographyMuted = forwardRef<
  HTMLParagraphElement,
  TypographyMutedProps
>(({ className, variant, ...props }, ref) => (
  <p
    ref={ref}
    className={cn(typographyMutedVariants({ variant }), className)}
    {...props}
  />
));
TypographyMuted.displayName = 'TypographyMuted';
