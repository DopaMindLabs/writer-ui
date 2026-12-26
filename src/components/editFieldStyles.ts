import { cn } from '@/lib/cn.js';
import { eyebrowRecipe } from './recipes.js';

export const editInputClass =
  'w-full border-0 border-b border-rule bg-transparent px-0 py-1 font-sans text-[13px] text-ink outline-none transition-colors focus:border-ink';

export const editLabelClass = cn(
  eyebrowRecipe({ tone: 'inherit' }),
  'flex flex-col gap-1',
);
