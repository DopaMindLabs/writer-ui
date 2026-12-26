import { Kbd } from './Kbd.js';
import { Eyebrow } from './Eyebrow.js';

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
            className="flex items-center justify-between font-sans text-[14px] text-ink-2"
          >
            <span>{label}</span>
            <Kbd
              keys={keys}
              className="border border-rule bg-paper-2 px-1.5 py-0.5 text-[12px] text-ink-3"
            />
          </li>
        ))}
      </ul>
    </div>
  );
};
