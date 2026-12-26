import { createLucideIcon, type LucideIcon } from '@/libs/icons.js';

/** A 1 in a circle, for numbered marks on a picture. */
export const NumberMark: LucideIcon = createLucideIcon({
  name: 'number-mark',
  size: 24,
  node: [
    ['circle', { cx: '12', cy: '12', r: '10', key: 'ring' }],
    ['path', { d: 'm10 9.5 2-1.5v8', key: 'one' }],
  ],
});
