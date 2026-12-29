import { Kbd } from '@/elements/Kbd.js';
import { Eyebrow } from '@/elements/Eyebrow.js';

interface ActionItemProps {
  text: string;
  /** A platform-neutral chord for {@link Kbd}, e.g. `mod+e`. */
  keys?: string;
  badge?: string;
}

export const ActionItem = ({ text, keys, badge }: ActionItemProps) => (
  <div className="writer-action-item">
    <span className="flex-1">{text}</span>
    {badge && (
      <Eyebrow asChild tone="ink3">
        <span>{badge}</span>
      </Eyebrow>
    )}
    {keys && <Kbd keys={keys} />}
  </div>
);
