import { createLucideIcon, type LucideIcon } from '@/libs/icons.js';

/** A circled 1 for numbered marks on an image. */
export const NumberMark: LucideIcon = createLucideIcon({
  name: 'number-mark',
  size: 24,
  node: [
    ['circle', { cx: '12', cy: '12', r: '10', key: 'ring' }],
    ['path', { d: 'm10 9.5 2-1.5v8', key: 'one' }],
  ],
});
