import { useCallback, useEffect } from 'react';
import {
  DialogPrimitiveContent,
  DialogPrimitiveDescription,
  DialogPrimitivePortal,
  DialogPrimitiveRoot,
  DialogPrimitiveTitle,
} from '@/components/Dialog/Dialog.primitives.js';
import { useObjectUrl } from '@/hooks/useObjectUrl.js';
import { cn } from '@/lib/cn.js';
import { LightboxHeader } from '@/components/ImageLightbox/LightboxHeader.js';
import { LightboxStage } from '@/components/ImageLightbox/LightboxStage.js';
import { overlayFadeClass } from './overlayStyles.js';
import { DialogOverlay } from '@/components/Dialog/DialogOverlay.js';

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
  /** Accessible description, and the accessible name when there is no image. */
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
        <DialogOverlay />
        <DialogPrimitiveContent
          data-testid="image-lightbox"
          className={cn(
            'writer-dialog flex max-h-[90vh] max-w-[92vw] flex-col p-2',
            overlayFadeClass,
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
              className="pt-1 text-center writer-caption"
            >
              {index + 1} / {count}
            </div>
          )}
        </DialogPrimitiveContent>
      </DialogPrimitivePortal>
    </DialogPrimitiveRoot>
  );
};
