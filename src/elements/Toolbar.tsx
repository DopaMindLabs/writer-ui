import { forwardRef, type HTMLAttributes } from '@/libs/react.js';
import * as RovingFocus from '@/libs/radix/RovingFocus.js';

export const Toolbar = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ dir, children, ...props }, ref) => (
    <RovingFocus.Root
      asChild
      ref={ref}
      role="toolbar"
      orientation="horizontal"
      dir={dir === 'rtl' || dir === 'ltr' ? dir : undefined}
      loop
      {...props}
    >
      <div dir={dir}>{children}</div>
    </RovingFocus.Root>
  ),
);
Toolbar.displayName = 'Toolbar';

export const ToolbarItem = RovingFocus.Item;
