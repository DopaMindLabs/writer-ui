import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/Dialog/index.js';
import { Button, type ButtonKind } from './Button.js';

export interface ConfirmDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  confirmLabel: string;
  cancelLabel: string;
  /** Read out for the close button in the corner. */
  closeLabel: string;
  confirmKind?: ButtonKind;
  onConfirm: () => void;
}

export const ConfirmDialog = ({
  open,
  onOpenChange,
  title,
  description,
  confirmLabel,
  cancelLabel,
  closeLabel,
  confirmKind = 'primary',
  onConfirm,
}: ConfirmDialogProps) => {
  const handleConfirm = (): void => {
    onConfirm();
    onOpenChange(false);
  };
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        data-testid="confirm-dialog"
        closeLabel={closeLabel}
        className="max-w-[400px]"
        {...(description ? {} : { 'aria-describedby': undefined })}
      >
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          {description && (
            <DialogDescription className="text-note text-ink-3">
              {description}
            </DialogDescription>
          )}
        </DialogHeader>
        <div className="-mx-6 -mb-6 mt-2 flex justify-end gap-2 border-t border-rule px-6 py-3.5">
          <DialogClose asChild>
            <Button kind="secondary" size="sm" data-testid="confirm-dialog-cancel">
              {cancelLabel}
            </Button>
          </DialogClose>
          <Button
            kind={confirmKind}
            size="sm"
            data-testid="confirm-dialog-confirm"
            autoFocus
            onClick={handleConfirm}
          >
            {confirmLabel}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
