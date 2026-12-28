import { forwardRef } from 'react';
import { cn } from '@/lib/cn.js';
import * as RadixDialog from '@/radix/Dialog.js';

export const DialogTitle = forwardRef<
  React.ComponentRef<typeof RadixDialog.Title>,
  React.ComponentPropsWithoutRef<typeof RadixDialog.Title>
>(({ className, ...props }, ref) => (
  <RadixDialog.Title
    ref={ref}
    className={cn(
      'text-title text-ink',
      className,
    )}
    {...props}
  />
));
DialogTitle.displayName = RadixDialog.Title.displayName;
