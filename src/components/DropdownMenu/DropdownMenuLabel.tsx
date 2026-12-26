import { forwardRef } from 'react';
import { cn } from '@/lib/cn.js';
import { eyebrowRecipe } from '@/components/Eyebrow.recipe.js';
import { DropdownMenuPrimitiveLabel } from '@/components/dropdown-menu.primitives.js';

export const DropdownMenuLabel = forwardRef<
  React.ComponentRef<typeof DropdownMenuPrimitiveLabel>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitiveLabel>
>(({ className, ...props }, ref) => (
  <DropdownMenuPrimitiveLabel
    ref={ref}
    className={cn(
      eyebrowRecipe(),
      'px-3.5 pb-1 pt-2',
      className,
    )}
    {...props}
  />
));
DropdownMenuLabel.displayName = DropdownMenuPrimitiveLabel.displayName;
