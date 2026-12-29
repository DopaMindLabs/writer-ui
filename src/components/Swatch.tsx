import { cn } from '@/utils/cn.js';
import { checkerboard } from '@/palettes.js';
import { ButtonBase } from '@/elements/ButtonBase.js';

const { light, dark } = checkerboard;
const check = `conic-gradient(${dark} 25%, ${light} 0 50%, ${dark} 0 75%, ${light} 0) 0 0 / 8px 8px`;

export interface SwatchProps {
  colour: string;
  label: string;
  selected?: boolean;
  onSelect: () => void;
  disabled?: boolean;
  className?: string;
}

/** One flat colour. The double outline marks the chosen one, so choice never rests on colour. */
export const Swatch = ({ colour, label, selected, onSelect, disabled, className }: SwatchProps) => (
  <ButtonBase
    aria-label={label}
    title={label}
    aria-pressed={selected}
    disabled={disabled}
    onClick={onSelect}
    style={colour === 'transparent'
      ? { background: `var(--check, ${check})` }
      : { backgroundColor: colour }}
    className={cn(
      'size-6 flex-none border border-rule disabled:opacity-50',
      selected && 'shadow-[0_0_0_2px_var(--paper),0_0_0_3px_var(--ink)]',
      className,
    )}
  />
);
