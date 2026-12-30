import { forwardRef, type ComponentPropsWithoutRef, type ComponentRef } from '@/libs/react.js';
import * as RadixDialog from '@/libs/radix/Dialog.js';
import { DialogOverlay, DialogPortal } from '@/elements/Dialog/index.js';
import { useDialogFocus } from '@/elements/Dialog/useDialogFocus.js';
import { cn } from '@/utils/cn.js';

export type SheetSide = 'start' | 'end' | 'bottom';

export interface SheetContentProps extends Omit<ComponentPropsWithoutRef<typeof RadixDialog.Content>, 'title'> {
  side: SheetSide;
  /** Names the sheet for screen readers. Its content shows any visible title. */
  title: string;
}

const sideClass: Record<SheetSide, string> = {
  start: 'writer-sheet-start data-[state=closed]:slide-out-to-left data-[state=open]:slide-in-from-left rtl:data-[state=closed]:slide-out-to-right rtl:data-[state=open]:slide-in-from-right',
  end: 'writer-sheet-end data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right rtl:data-[state=closed]:slide-out-to-left rtl:data-[state=open]:slide-in-from-left',
  bottom: 'writer-sheet-bottom data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom',
};

/** A drawer from the side or a sheet from the bottom edge. Use it inside Dialog. */
export const SheetContent = forwardRef<ComponentRef<typeof RadixDialog.Content>, SheetContentProps>(
  ({ side, title, className, children, onOpenAutoFocus, onCloseAutoFocus, ...props }, ref) => {
    const focusProps = useDialogFocus({ onOpenAutoFocus, onCloseAutoFocus });
    const isBottomSheet = side === 'bottom';
    return (
      <DialogPortal>
        <DialogOverlay className={isBottomSheet ? undefined : 'bg-scrim-drawer'} />
        <RadixDialog.Content
          ref={ref}
          aria-describedby={undefined}
          className={cn(
            'writer-sheet writer-animated data-[state=closed]:animate-out data-[state=open]:animate-in',
            sideClass[side],
            className,
          )}
          {...focusProps}
          {...props}
        >
          <RadixDialog.Title className="sr-only">{title}</RadixDialog.Title>
          {isBottomSheet && <div aria-hidden className="writer-sheet-handle" />}
          {children}
        </RadixDialog.Content>
      </DialogPortal>
    );
  },
);
SheetContent.displayName = 'SheetContent';
