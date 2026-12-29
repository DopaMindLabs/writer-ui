import { Icon } from '@/elements/Icon.js';
import { CheckIcon } from '@/elements/icons/index.js';
import { accentSwatches } from '@/palettes.js';

export const PlaceholderAccentDots = () => {
  return (
    <div className="flex items-center gap-2">
      {accentSwatches.map((colour, index) => (
        <span
          key={colour}
          className="inline-flex h-[22px] w-[22px] items-center justify-center rounded-full text-paper"
          style={{ background: index === 0 ? 'var(--ink)' : colour }}
          aria-hidden
        >
          {index === 0 && <Icon icon={CheckIcon} size="xs" />}
        </span>
      ))}
    </div>
  );
};
