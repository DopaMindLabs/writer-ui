import { cva, type VariantProps } from '@/lib/variants.js';

const smallButtonClass = 'h-(--writer-control-sm) px-3 text-caption';

export const buttonRecipe = cva('writer-button', {
  variants: {
    kind: {
      primary: 'writer-button-filled',
      secondary: 'writer-button-outline',
      ghost: 'writer-button-ghost',
      dangerous: 'writer-button-filled',
      bare: '',
    },
    size: {
      xs: smallButtonClass,
      sm: smallButtonClass,
      md: 'h-(--writer-control-md) px-4 text-control',
      lg: 'h-(--writer-control-lg) px-[22px] text-field',
      none: '',
    },
  },
  compoundVariants: [
    { kind: 'ghost', size: ['xs', 'sm', 'md', 'lg'], class: 'h-auto px-0 pb-0.5' },
  ],
  defaultVariants: { kind: 'primary', size: 'md' },
});

export type ButtonKind = NonNullable<VariantProps<typeof buttonRecipe>['kind']>;
export type ButtonSize = NonNullable<VariantProps<typeof buttonRecipe>['size']>;
