import { cn } from '../../lib/cn.js';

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
        'inline-block border border-rule bg-paper px-2.5 py-1.5 text-[14px] text-ink',
        mono && 'font-mono text-[12px] tracking-wider',
      )}
    >
      {value}
    </span>
  );
};
