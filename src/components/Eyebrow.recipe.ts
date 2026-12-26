import { cva, type VariantProps } from '../lib/variants.js';

export const eyebrowRecipe = cva(
  'font-sans text-[12px] leading-none',
  {
    variants: {
      tone: {
        ink: 'text-ink',
        ink2: 'text-ink-2',
        ink3: 'text-ink-3',
        ink4: 'text-ink-4',
        paper: 'text-paper',
        /** Let the parent set the colour for hover and active states. */
        inherit: '',
      },
    },
    defaultVariants: { tone: 'ink3' },
  },
);

export type EyebrowVariantProps = VariantProps<typeof eyebrowRecipe>;
