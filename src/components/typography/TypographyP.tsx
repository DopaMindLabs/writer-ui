import { forwardRef, type HTMLAttributes } from 'react';
import { cva, type VariantProps } from '@/lib/variants.js';
import { cn } from '@/lib/cn.js';

const typographyPVariants = cva('text-ink-2', {
  variants: {
    variant: {
      body: 'text-prose',
      lead: 'text-lead',
      tagline: 'text-quote',
      description: 'font-serif text-base text-ink-3',
      caption: 'text-note text-ink-3',
      empty: 'font-serif text-2xl text-ink',
      emptyHint: 'text-quote-lg text-ink-3',
    },
  },
  defaultVariants: { variant: 'body' },
});

export interface TypographyPProps
  extends HTMLAttributes<HTMLParagraphElement>,
    VariantProps<typeof typographyPVariants> {}

export const TypographyP = forwardRef<HTMLParagraphElement, TypographyPProps>(
  ({ className, variant, ...props }, ref) => (
    <p
      ref={ref}
      className={cn(typographyPVariants({ variant }), className)}
      {...props}
    />
  ),
);
TypographyP.displayName = 'TypographyP';
