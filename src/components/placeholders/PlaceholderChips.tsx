import type { ReactNode } from '@/libs/react.js';

interface PlaceholderChipsProps {
  options: ReactNode[];
  active?: number;
}

export const PlaceholderChips = ({ options, active = 0 }: PlaceholderChipsProps) => (
  <div className="flex flex-wrap gap-1.5">
    {options.map((label, index) => (
      <span key={index} className="writer-chip" data-active={index === active || undefined}>
        {label}
      </span>
    ))}
  </div>
);
