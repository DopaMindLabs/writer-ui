import { forwardRef, type HTMLAttributes } from 'react';
import { cn } from '@/lib/cn.js';

export const BlockQuote = forwardRef<
  HTMLQuoteElement,
  HTMLAttributes<HTMLQuoteElement> & { cite?: React.ReactNode }
>(({ className, children, cite, ...props }, ref) => (
  <blockquote
    ref={ref}
    className={cn(
      'my-6 border-l border-ink px-5 py-1 text-quote leading-normal text-ink',
      '[&>p+p]:mt-2',
      className,
    )}
    {...props}
  >
    {children}
    {cite && (
      <div className="mt-2.5 text-caption not-italic text-ink-3">
        {cite}
      </div>
    )}
  </blockquote>
));
BlockQuote.displayName = 'BlockQuote';
