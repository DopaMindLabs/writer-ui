import { Kbd } from '@/elements/Kbd.js';
import { Eyebrow } from '@/elements/Eyebrow.js';

interface ShortcutListProps {
  heading: string;
  items: readonly { keys: string; label: string }[];
}

export const ShortcutList = ({ heading, items }: ShortcutListProps) => {
  return (
    <div className="py-2">
      <Eyebrow className="mb-2">
        {heading}
      </Eyebrow>
      <ul className="space-y-1.5">
        {items.map(({ keys, label }) => (
          <li
            key={keys}
            className="flex items-center justify-between text-field text-ink-2"
          >
            <span>{label}</span>
            <Kbd
              keys={keys}
              className="border border-rule bg-paper-2 px-1.5 py-0.5 writer-caption"
            />
          </li>
        ))}
      </ul>
    </div>
  );
};
