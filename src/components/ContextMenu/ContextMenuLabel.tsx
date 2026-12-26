import { forwardRef } from 'react';
import { cn } from '@/lib/cn.js';
import { eyebrowRecipe } from '@/components/Eyebrow.recipe.js';
import { ContextMenuPrimitiveLabel } from '@/components/context-menu.primitives.js';

export const ContextMenuLabel = forwardRef<
  React.ComponentRef<typeof ContextMenuPrimitiveLabel>,
  React.ComponentPropsWithoutRef<typeof ContextMenuPrimitiveLabel>
>(({ className, ...props }, ref) => (
  <ContextMenuPrimitiveLabel
    ref={ref}
    className={cn(eyebrowRecipe(), 'px-3.5 pb-1 pt-2', className)}
    {...props}
  />
));
ContextMenuLabel.displayName = ContextMenuPrimitiveLabel.displayName;
