import type { ReactNode } from 'react';
import { Eyebrow } from './Eyebrow.js';
import { TypographyP } from '@/components/typography/index.js';

export { ReaderRail, type ReaderRailProps } from './ReaderRail.js';

interface ReaderPanelProps {
  title: string;
  testId?: string;
  /** Shown as a caption count in the head when defined (e.g. the highlight total). */
  count?: number;
  footerSlot?: ReactNode;
  children: ReactNode;
}

/**
 * The reader's side-panel shell: a titled head with an optional count, a
 * scrolling body, and a footer slot. It owns the chrome only — the caller
 * chooses the body (the highlights list or the info rows).
 */
export const ReaderPanel = ({
  title,
  testId,
  count,
  footerSlot,
  children,
}: ReaderPanelProps) => {
  return (
    <aside
      data-testid={testId}
      aria-label={title}
      className="flex w-[286px] flex-col border-l border-rule bg-paper"
    >
      <div className="flex h-12 items-center justify-between border-b border-rule px-5">
        <TypographyP variant="caption" className="not-italic font-medium text-ink">
          {title}
        </TypographyP>
        {count !== undefined && <Eyebrow>{count}</Eyebrow>}
      </div>
      <div className="flex-1 overflow-y-auto">{children}</div>
      {footerSlot}
    </aside>
  );
};
