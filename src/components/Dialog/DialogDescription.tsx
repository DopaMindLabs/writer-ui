import { forwardRef } from 'react';
import { cn } from '@/lib/cn.js';
import { DialogPrimitiveDescription } from '@/components/dialog.primitives.js';

export const DialogDescription = forwardRef<
  React.ComponentRef<typeof DialogPrimitiveDescription>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitiveDescription>
>(({ className, ...props }, ref) => (
  <DialogPrimitiveDescription
    ref={ref}
    className={cn('text-sm text-ink-3', className)}
    {...props}
  />
));
DialogDescription.displayName = DialogPrimitiveDescription.displayName;
