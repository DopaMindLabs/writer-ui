import { forwardRef, type ComponentPropsWithoutRef, type ComponentRef } from '@/libs/react.js';
import { IconButton } from '@/components/IconButton.js';
import { DialogClose, DialogSurface } from '@/elements/Dialog/index.js';
import { overlayZoomClass } from '@/elements/overlayStyles.js';
import { CloseIcon } from '@/elements/icons/index.js';
import { cn } from '@/utils/cn.js';

export interface DialogContentProps
  extends ComponentPropsWithoutRef<typeof DialogSurface> {
  closeLabel: string;
}

export const DialogContent = forwardRef<
  ComponentRef<typeof DialogSurface>,
  DialogContentProps
>(({ className, closeLabel, children, ...props }, ref) => (
  <DialogSurface
    ref={ref}
    className={cn('grid w-full max-w-lg gap-4 duration-200', overlayZoomClass, className)}
    {...props}
  >
    {children}
    <DialogClose asChild>
      <IconButton icon={CloseIcon} label={closeLabel} className="absolute right-2.5 top-2.5" />
    </DialogClose>
  </DialogSurface>
));
DialogContent.displayName = 'DialogContent';
