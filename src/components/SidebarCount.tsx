import type { HTMLAttributes } from '@/libs/react.js';
import { cn } from '@/utils/cn.js';

interface SidebarCountProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  count: number;
  marked?: boolean;
}

export const SidebarCount = ({ count, marked, className, ...props }: SidebarCountProps) => (
  <span
    className={cn('inline-flex h-3 min-w-3 items-center justify-center writer-caption', className)}
    {...props}
  >
    {count > 0 ? `${count.toLocaleString()}${marked ? '◦' : ''}` : '◌'}
  </span>
);
