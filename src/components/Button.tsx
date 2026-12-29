import { forwardRef } from '@/libs/react.js';
import { type VariantProps } from '@/libs/variants.js';
import { cn } from '@/utils/cn.js';
import { buttonRecipe } from '@/elements/Button.recipe.js';
import { ButtonBase, type ButtonBaseProps } from '@/elements/ButtonBase.js';

export type { ButtonKind, ButtonSize } from '@/elements/Button.recipe.js';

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
