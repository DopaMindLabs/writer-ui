import { forwardRef } from 'react';
import { type VariantProps } from '@/lib/variants.js';
import { cn } from '@/lib/cn.js';
import { buttonRecipe } from './Button.recipe.js';
import { ButtonBase, type ButtonBaseProps } from '@/elements/ButtonBase.js';

export type { ButtonKind, ButtonSize } from './Button.recipe.js';

export interface ButtonProps extends ButtonBaseProps, VariantProps<typeof buttonRecipe> {}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, kind, size, ...props }, ref) => (
    <ButtonBase
      ref={ref}
      className={cn(buttonRecipe({ kind, size }), className)}
      {...props}
    />
  ),
);
Button.displayName = 'Button';
