import { forwardRef } from 'react';
import { cn } from '@/lib/cn.js';
import { DialogPrimitiveTitle } from '@/components/dialog.primitives.js';

export const DialogTitle = forwardRef<
  React.ComponentRef<typeof DialogPrimitiveTitle>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitiveTitle>
>(({ className, ...props }, ref) => (
  <DialogPrimitiveTitle
    ref={ref}
    className={cn(
      'font-serif text-[22px] font-normal leading-[1.15] tracking-[-0.4px] text-ink',
      className,
    )}
    {...props}
  />
));
DialogTitle.displayName = DialogPrimitiveTitle.displayName;
