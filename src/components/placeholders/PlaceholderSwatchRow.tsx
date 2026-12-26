import { Eyebrow } from '@/components/Eyebrow.js';

export const PlaceholderSwatchRow = ({
  name,
  color,
  rename,
  tune,
}: {
  name: string;
  color: string;
  rename: string;
  tune: string;
}) => {
  return (
    <div className="flex items-center gap-3.5 border border-rule p-3">
      <div
        className="h-7 w-7 border border-rule"
        style={{ background: color }}
        aria-hidden
      />
      <div className="min-w-0 flex-1">
        <div className="font-serif text-[14px] font-medium text-ink">{name}</div>
        <Eyebrow>{color.toUpperCase()}</Eyebrow>
      </div>
      <span className="font-sans text-[12px] text-ink-3">{rename}</span>
      <span className="font-sans text-[12px] text-ink-3">{tune}</span>
    </div>
  );
};
