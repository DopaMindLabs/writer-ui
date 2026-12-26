import type { LucideProps } from './index.js';
import { resolveIcon, type IconSource } from './iconNames.js';
import { cn } from '../lib/cn.js';

export type { IconName, IconSource } from './iconNames.js';
export type IconSize = 'xs' | 'sm' | 'md' | 'lg';

const ICON_SIZE: Record<IconSize, string> = {
  xs: 'h-3 w-3',
  sm: 'h-3.5 w-3.5',
  md: 'h-4 w-4',
  lg: 'h-5 w-5',
};

export interface IconProps extends Omit<LucideProps, 'size'> {
  icon: IconSource;
  size?: IconSize | number;
}

export const Icon = ({ icon, size = 'sm', className, ...props }: IconProps) => {
  const Glyph = resolveIcon(icon);
  const labelled = props['aria-label'] ?? props['aria-labelledby'];
  return (
    <Glyph
      size={typeof size === 'number' ? size : undefined}
      className={cn(typeof size === 'string' && ICON_SIZE[size], className)}
      aria-hidden={labelled ? undefined : true}
      {...props}
    />
  );
};
