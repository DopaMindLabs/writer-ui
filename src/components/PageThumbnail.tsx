import { useEffect, useRef } from '@/libs/react.js';
import { BlobImage } from '@/elements/BlobImage.js';
import { cn } from '@/utils/cn.js';
import { ButtonBase } from '@/elements/ButtonBase.js';

interface PageThumbnailProps {
  readonly label: string;
  readonly blob: Blob;
  readonly pageNumber: number;
  readonly selected: boolean;
  readonly focusWhenSelected?: boolean;
  readonly onSelect: () => void;
}

export const PageThumbnail = ({
  label,
  blob,
  pageNumber,
  selected,
  focusWhenSelected = false,
  onSelect,
}: PageThumbnailProps) => {
  const ref = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!selected || !ref.current) return;
    ref.current.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    if (focusWhenSelected) ref.current.focus();
  }, [focusWhenSelected, selected]);

  return (
    <ButtonBase
      ref={ref}
      aria-label={label}
      aria-current={selected ? 'page' : undefined}
      onClick={onSelect}
      className={cn(
        'relative h-24 w-16 shrink-0 border bg-paper p-1',
        selected ? 'border-ink' : 'border-rule hover:border-ink-3',
      )}
    >
      <BlobImage blob={blob} alt="" aria-hidden className="h-full w-full object-contain" />
      <span className={cn('absolute bottom-1 right-1 bg-paper/90 px-1 writer-caption', selected && 'font-medium text-ink')}>
        {pageNumber}
      </span>
    </ButtonBase>
  );
};
