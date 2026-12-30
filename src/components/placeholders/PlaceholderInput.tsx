import { cn } from '@/utils/cn.js';

export const PlaceholderInput = ({
  value,
  width = 220,
  mono = false,
}: {
  value: string;
  width?: number;
  mono?: boolean;
}) => {
  return (
    <span
      aria-hidden
      style={{ width }}
      className={cn(
        'writer-field-line writer-field-padded inline-block max-w-full text-field text-ink',
        mono && 'text-caption font-mono',
      )}
    >
      {value}
    </span>
  );
};
