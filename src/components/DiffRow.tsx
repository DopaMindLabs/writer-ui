import { cn } from '@/utils/cn.js';

export const DiffRow = ({
  row,
}: {
  row: { kind: 'equal' | 'added' | 'removed' | 'changed'; left: string; right: string };
}) => (
  <>
    <div
      data-testid={`diff-before-${row.kind}`}
      className={cn(
        'min-h-[1.5em] whitespace-pre-wrap wrap-anywhere bg-paper px-2 py-0.5 text-ink',
        (row.kind === 'removed' || row.kind === 'changed') &&
          'bg-danger-bg text-danger-bg-ink',
      )}
    >
      {row.left}
    </div>
    <div
      data-testid={`diff-after-${row.kind}`}
      className={cn(
        'min-h-[1.5em] whitespace-pre-wrap wrap-anywhere bg-paper px-2 py-0.5 text-ink',
        (row.kind === 'added' || row.kind === 'changed') &&
          'bg-success-bg text-success-bg-ink',
      )}
    >
      {row.right}
    </div>
  </>
);
