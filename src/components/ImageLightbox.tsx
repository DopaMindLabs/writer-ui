import { useCallback, useEffect } from 'react';
import {
  DialogPrimitiveContent,
  DialogPrimitiveDescription,
  DialogPrimitiveOverlay,
  DialogPrimitivePortal,
  DialogPrimitiveRoot,
  DialogPrimitiveTitle,
} from '@/components/Dialog/Dialog.primitives.js';
import { useObjectUrl } from '@/hooks/useObjectUrl.js';
import { cn } from '@/lib/cn.js';
import { LightboxHeader } from '@/components/ImageLightbox/LightboxHeader.js';
import { LightboxStage } from '@/components/ImageLightbox/LightboxStage.js';

export interface LightboxImage {
  blob: Blob;
  name: string;
}

export interface ImageLightboxProps {
  images: readonly LightboxImage[];
  index: number;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onIndexChange?: (index: number) => void;
  /** Read out when the viewer opens, and names it when there is no picture. */
  description: string;
  closeLabel: string;
  previousLabel: string;
  nextLabel: string;
}

const useArrowKeyPaging = (
  enabled: boolean,
  onPage: (delta: number) => void,
) => {
  useEffect(() => {
    if (!enabled) return undefined;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') onPage(-1);
      if (e.key === 'ArrowRight') onPage(1);
    };
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('keydown', onKey); };
  }, [enabled, onPage]);
};

export const ImageLightbox = ({
  images, index, open, onOpenChange, onIndexChange,
  description, closeLabel, previousLabel, nextLabel,
}: ImageLightboxProps) => {
  const current = images.at(index);
  const url = useObjectUrl(current?.blob ?? null);
  const count = images.length;
  const canPage = count > 1 && Boolean(onIndexChange);

  const go = useCallback(
    (delta: number) => {
      if (!onIndexChange || count === 0) return;
      onIndexChange((index + delta + count) % count);
    },
    [onIndexChange, count, index],
  );

  useArrowKeyPaging(open && canPage, go);

  return (
    <DialogPrimitiveRoot open={open} onOpenChange={onOpenChange}>
      <DialogPrimitivePortal>
        <DialogPrimitiveOverlay className="fixed inset-0 z-50 bg-scrim data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
        <DialogPrimitiveContent
          data-testid="image-lightbox"
          className={cn(
            'fixed left-1/2 top-1/2 z-50 flex max-h-[90vh] max-w-[92vw] -translate-x-1/2 -translate-y-1/2 flex-col border border-rule bg-paper p-2 shadow-overlay-dialog',
            'data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0',
          )}
        >
          <DialogPrimitiveTitle className="sr-only">
            {current?.name ?? description}
          </DialogPrimitiveTitle>
          <DialogPrimitiveDescription className="sr-only">
            {description}
          </DialogPrimitiveDescription>

          <LightboxHeader
            name={current?.name}
            closeLabel={closeLabel}
            onClose={() => { onOpenChange(false); }}
          />
          <LightboxStage
            url={url}
            name={current?.name}
            canPage={canPage}
            previousLabel={previousLabel}
            nextLabel={nextLabel}
            onPage={go}
          />

          {count > 1 && (
            <div
              data-testid="image-lightbox-counter"
              aria-live="polite"
              className="pt-1 text-center text-caption text-ink-3"
            >
              {index + 1} / {count}
            </div>
          )}
        </DialogPrimitiveContent>
      </DialogPrimitivePortal>
    </DialogPrimitiveRoot>
  );
};
