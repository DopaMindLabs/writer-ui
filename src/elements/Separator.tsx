import { forwardRef, type ComponentPropsWithoutRef, type ComponentRef } from '@/libs/react.js';
import { cn } from '@/utils/cn.js';
import * as RadixSeparator from '@/libs/radix/Separator.js';

type RadixSeparatorProps = ComponentPropsWithoutRef<
  typeof RadixSeparator.Root
>;

export interface SeparatorProps extends RadixSeparatorProps {
  light?: boolean;
}

export const Separator = forwardRef<
  ComponentRef<typeof RadixSeparator.Root>,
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
