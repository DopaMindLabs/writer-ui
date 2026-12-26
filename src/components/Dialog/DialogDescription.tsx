import { forwardRef } from 'react';
import { cn } from '@/lib/cn.js';
import { DialogPrimitiveDescription } from '@/components/dialog.primitives.js';

export const DialogDescription = forwardRef<
  React.ComponentRef<typeof DialogPrimitiveDescription>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitiveDescription>
>(({ className, ...props }, ref) => (
  <DialogPrimitiveDescription
    ref={ref}
    className={cn('font-serif text-[14px] leading-[1.55] text-ink-2', className)}
    {...props}
  />
));
DialogDescription.displayName = DialogPrimitiveDescription.displayName;
