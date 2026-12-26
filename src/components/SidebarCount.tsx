import type { HTMLAttributes } from 'react';
import { cn } from '../lib/cn.js';

interface SidebarCountProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  count: number;
  marked?: boolean;
}

export const SidebarCount = ({ count, marked, className, ...props }: SidebarCountProps) => (
  <span
    className={cn('inline-flex h-3 min-w-3 items-center justify-center font-sans text-[12px] text-ink-3', className)}
    {...props}
  >
    {count > 0 ? `${count.toLocaleString()}${marked ? '◦' : ''}` : '◌'}
  </span>
);
