import { cva, type VariantProps } from '@/libs/variants.js';

// Radix sets data-disabled itself. Standalone rows use the equivalent class.
export const menuItemRecipe = cva('group writer-menu-item', {
  variants: {
    disabled: { true: 'writer-menu-item-disabled' },
  },
});

export type MenuItemVariantProps = VariantProps<typeof menuItemRecipe>;
