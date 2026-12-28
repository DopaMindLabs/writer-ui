import { forwardRef } from 'react';
import { cn } from '@/lib/cn.js';
import * as RadixSeparator from '@/radix/Separator.js';

type RadixSeparatorProps = React.ComponentPropsWithoutRef<
  typeof RadixSeparator.Root
>;

export interface SeparatorProps extends RadixSeparatorProps {
  light?: boolean;
}

export const Separator = forwardRef<
  React.ComponentRef<typeof RadixSeparator.Root>,
  SeparatorProps
>(
  (
    {
      className,
      orientation = 'horizontal',
      decorative = true,
      light = false,
      ...props
    },
    ref,
  ) => (
    <RadixSeparator.Root
      ref={ref}
      decorative={decorative}
      orientation={orientation}
      className={cn(
        'shrink-0',
        light ? 'bg-rule-s' : 'bg-rule',
        orientation === 'horizontal' ? 'h-px w-full' : 'h-full w-px',
        className,
      )}
      {...props}
    />
  ),
);
Separator.displayName = RadixSeparator.Root.displayName;
