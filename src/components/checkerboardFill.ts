import { checkerboard } from '@/palettes.js';

const { light, dark } = checkerboard;

/** Stands for "see-through" behind a colour. */
export const checkerboardFill =
  `var(--check, conic-gradient(${dark} 25%, ${light} 0 50%, ${dark} 0 75%, ${light} 0) 0 0 / 8px 8px)`;
