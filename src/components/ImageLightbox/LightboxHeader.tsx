import { X } from '@/icons/index.js';
import { IconButton } from '@/components/IconButton.js';
import { Eyebrow } from '@/components/Eyebrow.js';

export const LightboxHeader = ({
  name,
  onClose,
}: {
  name: string | undefined;
  onClose: () => void;
}) => (
  <div className="flex items-center justify-between gap-2 pb-1.5">
    <Eyebrow asChild>
      <span className="min-w-0 truncate">{name}</span>
    </Eyebrow>
    <IconButton
      icon={X}
      label="Close image"
      buttonSize="sm"
      iconSize="sm"
      onClick={onClose}
      data-testid="image-lightbox-close"
      className="text-ink-4"
    />
  </div>
);
