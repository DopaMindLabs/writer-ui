import { forwardRef } from 'react';
import { cn } from '@/lib/cn.js';
import * as RadixDialog from '@/radix/Dialog.js';

export const DialogDescription = forwardRef<
  React.ComponentRef<typeof RadixDialog.Description>,
  React.ComponentPropsWithoutRef<typeof RadixDialog.Description>
>(({ className, ...props }, ref) => (
  <RadixDialog.Description
    ref={ref}
    className={cn('text-body text-ink-2', className)}
    {...props}
  />
));
DialogDescription.displayName = RadixDialog.Description.displayName;
