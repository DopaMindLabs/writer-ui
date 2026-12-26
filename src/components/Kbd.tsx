import { cva, type VariantProps } from '@/lib/variants.js';
import { cn } from '@/lib/cn.js';
import { formatChord } from '@/lib/formatChord.js';

const kbdRecipe = cva('', {
  variants: {
    variant: {
      hint: 'text-caption text-ink-3',
      inline: 'text-code text-ink',
    },
  },
  defaultVariants: { variant: 'hint' },
});

export interface KbdProps extends VariantProps<typeof kbdRecipe> {
  /** Join keys with `+`. The `mod` key maps to ⌘ on Apple devices and Ctrl elsewhere. */
  keys: string;
  className?: string;
}

/** Use `inline` inside prose and {@link formatChord} for plain text. */
export const Kbd = ({ keys, variant, className }: KbdProps) => {
  const display = formatChord(keys);
  return <kbd className={cn(kbdRecipe({ variant }), className)}>{display}</kbd>;
};
