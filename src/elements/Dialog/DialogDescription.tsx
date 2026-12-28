import { forwardRef, type ComponentPropsWithoutRef, type ComponentRef } from '@/libs/react.js';
import { cn } from '@/utils/cn.js';
import * as RadixDialog from '@/libs/radix/Dialog.js';

export const DialogDescription = forwardRef<
  ComponentRef<typeof RadixDialog.Description>,
  ComponentPropsWithoutRef<typeof RadixDialog.Description>
>(({ className, ...props }, ref) => (
  <RadixDialog.Description
    ref={ref}
    className={cn('text-body text-ink-2', className)}
    {...props}
  />
));
DialogDescription.displayName = RadixDialog.Description.displayName;
