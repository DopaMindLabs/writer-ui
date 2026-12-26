import { cn } from '../lib/cn.js';
import { eyebrowRecipe } from './recipes.js';

export const editInputClass =
  'w-full border border-rule bg-paper px-2 py-1 text-[13px] text-ink outline-none focus:border-ink';

export const editLabelClass = cn(
  eyebrowRecipe({ tone: 'inherit' }),
  'flex flex-col gap-1',
);
