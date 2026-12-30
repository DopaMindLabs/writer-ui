import type { ReactNode } from '@/libs/react.js';
import { Eyebrow } from '@/elements/Eyebrow.js';
import { TypographyP } from '@/elements/typography/index.js';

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
      className="flex w-(--writer-reader-width) max-w-full flex-col border-s border-rule bg-paper"
    >
      <div className="flex h-12 items-center justify-between border-b border-rule px-5">
        <TypographyP variant="caption" className="truncate font-medium text-ink">
          {title}
        </TypographyP>
        {count !== undefined && <Eyebrow>{count}</Eyebrow>}
      </div>
      <div className="flex-1 overflow-y-auto">{children}</div>
      {footerSlot}
    </aside>
  );
};
