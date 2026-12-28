import { cva, type VariantProps } from '@/libs/variants.js';
import { cn } from '@/utils/cn.js';
import { formatChord } from '@/utils/formatChord.js';

const kbdRecipe = cva('', {
  variants: {
    variant: {
      hint: 'writer-caption',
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
