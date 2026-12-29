import { forwardRef, type HTMLAttributes } from '@/libs/react.js';
import { cva, type VariantProps } from '@/libs/variants.js';
import { cn } from '@/utils/cn.js';

const mutedTextRecipe = cva('text-ink-3', {
  variants: {
    variant: {
      default: 'text-field',
      xs: 'text-caption',
    },
  },
  defaultVariants: { variant: 'default' },
});

export interface TypographyMutedProps
  extends HTMLAttributes<HTMLParagraphElement>,
    VariantProps<typeof mutedTextRecipe> {}

export const TypographyMuted = forwardRef<
  HTMLParagraphElement,
  TypographyMutedProps
>(({ className, variant, ...props }, ref) => (
  <p
    ref={ref}
    className={cn(mutedTextRecipe({ variant }), className)}
    {...props}
  />
));
TypographyMuted.displayName = 'TypographyMuted';
