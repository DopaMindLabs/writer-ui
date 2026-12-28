import { forwardRef, type LabelHTMLAttributes } from '@/libs/react.js';
import { cva, type VariantProps } from '@/libs/variants.js';
import { cn } from '@/utils/cn.js';

const labelRecipe = cva('text-control', {
  variants: {
    variant: {
      default: 'leading-tight',
      secondary: '',
    },
    tone: {
      ink: 'text-ink',
      ink2: 'text-ink-2',
      ink3: 'text-ink-3',
    },
    weight: {
      regular: 'font-normal',
      medium: 'font-medium',
    },
  },
  defaultVariants: { variant: 'default' },
});

type LabelVariants = VariantProps<typeof labelRecipe>;

export interface LabelProps
  extends LabelHTMLAttributes<HTMLLabelElement>,
    LabelVariants {}

export const Label = forwardRef<HTMLLabelElement, LabelProps>(
  ({
    variant,
    className,
    tone = variant === 'secondary' ? 'ink2' : 'ink',
    weight = variant === 'secondary' ? null : 'medium',
    ...props
  }, ref) => (
    <label
      ref={ref}
      className={cn(labelRecipe({ variant, tone, weight }), className)}
      {...props}
    />
  ),
);
Label.displayName = 'Label';
