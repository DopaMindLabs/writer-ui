import { type ReactNode } from '@/libs/react.js';
import { Anchor } from '@/elements/Anchor.js';
import { cn } from '@/utils/cn.js';

export const SkipLink = ({
  targetId = 'main-content',
  children,
  className,
}: {
  targetId?: string;
  children: ReactNode;
  className?: string;
}) => (
  <Anchor
    href={`#${targetId}`}
    className={cn(
      'sr-only',
      'focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[100]',
      'focus:bg-ink focus:px-4 focus:py-2 focus:text-control',
      'focus:text-paper focus:no-underline',
      'focus:outline-none focus:ring-(length:--focus-ring-width) focus:ring-ink focus:ring-offset-2',
      className,
    )}
  >
    {children}
  </Anchor>
);
