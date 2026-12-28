import { cn } from '@/utils/cn.js';
import { eyebrowRecipe } from './Eyebrow.recipe.js';

export const editInputClass = 'writer-field writer-field-line py-1 text-control';

export const editLabelClass = cn(
  eyebrowRecipe({ tone: 'inherit' }),
  'flex flex-col gap-1',
);
