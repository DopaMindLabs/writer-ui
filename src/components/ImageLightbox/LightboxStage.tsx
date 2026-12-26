import { ChevronLeft, ChevronRight } from '@/icons/index.js';
import { IconButton } from '@/components/IconButton.js';

export const LightboxStage = ({
  url,
  name,
  canPage,
  onPage,
}: {
  url: string | null;
  name: string | undefined;
  canPage: boolean;
  onPage: (delta: number) => void;
}) => (
  <div className="relative flex min-h-0 flex-1 items-center justify-center">
    {canPage && (
      <IconButton
        icon={ChevronLeft}
        label="Previous image"
        onClick={() => { onPage(-1); }}
        data-testid="image-lightbox-prev"
        className="absolute left-1 z-10 bg-paper/80 text-ink-3 hover:bg-paper hover:text-ink"
      />
    )}
    {url ? (
      <img
        src={url}
        alt={name ?? ''}
        data-testid="image-lightbox-image"
        className="max-h-[80vh] max-w-[88vw] object-contain"
      />
    ) : null}
    {canPage && (
      <IconButton
        icon={ChevronRight}
        label="Next image"
        onClick={() => { onPage(1); }}
        data-testid="image-lightbox-next"
        className="absolute right-1 z-10 bg-paper/80 text-ink-3 hover:bg-paper hover:text-ink"
      />
    )}
  </div>
);
