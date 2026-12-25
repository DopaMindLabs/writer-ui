import { createLucideIcon, type LucideIcon } from 'lucide-react';

export * from 'lucide-react';

/** A variable-width stroke for pen and brush controls. */
export const StrokeSample: LucideIcon = createLucideIcon({
  name: 'stroke-sample',
  size: 24,
  node: [['path', { d: 'M4 16C6 6 10 6 12 12S18 18 20 8', key: 'stroke' }]],
});
