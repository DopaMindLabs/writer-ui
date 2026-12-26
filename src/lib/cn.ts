import { clsx, type ClassValue } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';
import { TEXT_STYLES } from './textStyles.generated.js';

export { TEXT_STYLES };

// Without this, tailwind-merge reads `text-caption` as a colour and drops it beside `text-ink`.
// A later size such as `text-sm` keeps the style, so its font and slant stay.
const mergeClasses = extendTailwindMerge<'text-style'>({
  extend: {
    classGroups: {
      'text-style': [{ text: [...TEXT_STYLES] }],
      tracking: [{ tracking: ['control'] }],
    },
    conflictingClassGroups: { 'text-style': ['font-size', 'leading'] },
  },
});

export const cn = (...inputs: ClassValue[]) => mergeClasses(clsx(inputs));
