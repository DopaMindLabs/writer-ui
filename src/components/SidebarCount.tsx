import type { HTMLAttributes } from '@/libs/react.js';
import { cn } from '@/utils/cn.js';

interface SidebarCountProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  count: number;
  locale?: string;
  marked?: boolean;
}

const formatCount = (count: number, marked?: boolean, locale?: string) => {
  if (count <= 0) return '◌';
  const display = count.toLocaleString(locale);
  return marked ? `${display}◦` : display;
};

export const SidebarCount = ({ count, marked, locale, className, ...props }: SidebarCountProps) => (
  <span
    className={cn('inline-flex h-3 min-w-3 items-center justify-center writer-caption', className)}
    {...props}
  >
    {formatCount(count, marked, locale)}
  </span>
);
