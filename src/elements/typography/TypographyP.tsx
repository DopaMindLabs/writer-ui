import { forwardRef, type HTMLAttributes } from '@/libs/react.js';
import { cva, type VariantProps } from '@/libs/variants.js';
import { cn } from '@/utils/cn.js';

const paragraphRecipe = cva('text-ink-2', {
  variants: {
    variant: {
      body: 'text-prose',
      lead: 'text-lead',
      tagline: 'text-quote',
      description: 'text-description text-ink-3',
      caption: 'text-caption text-ink-3',
      empty: 'text-empty-title text-ink',
      emptyHint: 'text-quote-lg text-ink-3',
    },
  },
  defaultVariants: { variant: 'body' },
});

export interface TypographyPProps
  extends HTMLAttributes<HTMLParagraphElement>,
    VariantProps<typeof paragraphRecipe> {}

export const TypographyP = forwardRef<HTMLParagraphElement, TypographyPProps>(
  ({ className, variant, ...props }, ref) => (
    <p
      ref={ref}
      className={cn(paragraphRecipe({ variant }), className)}
      {...props}
    />
  ),
);
TypographyP.displayName = 'TypographyP';
