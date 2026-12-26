import { clsx, type ClassValue } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

/** Names of the `text-*` styles in `styles/theme.css`. */
export const TEXT_STYLES = [
  'caption',
  'control',
  'field',
  'body',
  'body-sm',
  'prose',
  'lead',
  'note-sm',
  'note',
  'note-lg',
  'quote',
  'quote-lg',
  'card-title',
  'heading',
  'title',
  'section-title',
  'page-title',
  'display',
  'code',
] as const;

// Without this, tailwind-merge reads `text-caption` as a colour and drops it beside `text-ink`.
// A later size such as `text-sm` keeps the style, so its font and slant stay.
const merge = extendTailwindMerge<'text-style'>({
  extend: {
    classGroups: {
      'text-style': [{ text: [...TEXT_STYLES] }],
      tracking: [{ tracking: ['control'] }],
    },
    conflictingClassGroups: { 'text-style': ['font-size', 'leading'] },
  },
});

export const cn = (...inputs: ClassValue[]) => {
  return merge(clsx(inputs));
};
