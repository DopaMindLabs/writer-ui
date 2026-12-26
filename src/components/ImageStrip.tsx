import { ImageThumb } from './ImageThumb.js';

interface ImageStripProps {
  testId?: string;
  attachments: readonly { id: string; blob: Blob; name: string }[];
  onRemove: (id: string) => void;
  onOpenImage: (index: number) => void;
  /** Given the picture's name, the words a screen reader says for each button. */
  openLabel: (name: string) => string;
  removeLabel: (name: string) => string;
}

export const ImageStrip = ({
  testId,
  attachments,
  onRemove,
  onOpenImage,
  openLabel,
  removeLabel,
}: ImageStripProps) => {
  if (attachments.length === 0) return null;
  return (
    <div
      data-no-drag
      onPointerDown={(e) => { e.stopPropagation(); }}
      data-testid={testId && `${testId}-images`}
      className="flex flex-wrap gap-1"
    >
      {attachments.map((attachment, index) => (
        <ImageThumb
          key={attachment.id}
          blob={attachment.blob}
          name={attachment.name}
          size="sm"
          openLabel={openLabel(attachment.name)}
          onOpen={() => { onOpenImage(index); }}
          openTestId={testId && `${testId}-image-${attachment.id}-open`}
          removeLabel={removeLabel(attachment.name)}
          onRemove={() => { onRemove(attachment.id); }}
          removeTestId={testId && `${testId}-image-${attachment.id}-remove`}
          data-testid={testId && `${testId}-image-${attachment.id}`}
        />
      ))}
    </div>
  );
};
