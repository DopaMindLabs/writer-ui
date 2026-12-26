import { Check } from '@/icons/index.js';
import { accentSwatches } from '@/palettes.js';

export const PlaceholderAccentDots = () => {
  return (
    <div className="flex items-center gap-2">
      {accentSwatches.map((colour, i) => (
        <span
          key={colour}
          className="inline-flex h-[22px] w-[22px] items-center justify-center rounded-full text-paper"
          style={{ background: i === 0 ? 'var(--ink)' : colour }}
          aria-hidden
        >
          {i === 0 && <Check className="h-3 w-3" />}
        </span>
      ))}
    </div>
  );
};
