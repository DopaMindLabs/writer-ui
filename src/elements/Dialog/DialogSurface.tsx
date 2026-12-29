import { forwardRef, type ComponentPropsWithoutRef, type ComponentRef } from '@/libs/react.js';
import * as RadixDialog from '@/libs/radix/Dialog.js';
import { cn } from '@/utils/cn.js';
import { DialogOverlay } from './DialogOverlay.js';

export const DialogSurface = forwardRef<
  ComponentRef<typeof RadixDialog.Content>,
  ComponentPropsWithoutRef<typeof RadixDialog.Content>
>(({ className, ...props }, ref) => (
  <RadixDialog.Portal>
    <DialogOverlay />
    <RadixDialog.Content ref={ref} className={cn('writer-dialog', className)} {...props} />
  </RadixDialog.Portal>
));
DialogSurface.displayName = 'DialogSurface';
