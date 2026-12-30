import { cn } from '@/utils/cn.js';
import { ButtonBase } from '@/elements/ButtonBase.js';
import { checkerboardFill } from './checkerboardFill.js';

export interface SwatchProps {
  colour: string;
  label: string;
  selected?: boolean;
  onSelect: () => void;
  disabled?: boolean;
  className?: string;
}

/** One flat colour. An outline marks the chosen one, so choice never rests on colour. */
export const Swatch = ({ colour, label, selected, onSelect, disabled, className }: SwatchProps) => (
  <ButtonBase
    aria-label={label}
    title={label}
    aria-pressed={selected}
    disabled={disabled}
    onClick={onSelect}
    style={colour === 'transparent'
      ? { background: checkerboardFill }
      : { backgroundColor: colour }}
    className={cn(
      'writer-swatch size-6 flex-none disabled:opacity-50',
      className,
    )}
  />
);
