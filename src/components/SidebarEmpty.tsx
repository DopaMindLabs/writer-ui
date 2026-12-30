import { cn } from '@/utils/cn.js';

export const SidebarEmpty = ({
  label, testId,
  indented = false,
}: {
  label: string;
  testId?: string;
  indented?: boolean;
}) => {
  return (
    <div
      data-testid={testId}
      className={cn('text-note-sm text-ink-3', indented ? 'ps-7 pe-5 py-1' : 'px-5 py-1.5')}
    >
      {label}
    </div>
  );
};
