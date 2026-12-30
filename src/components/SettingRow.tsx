import type { ReactNode } from '@/libs/react.js';
import { cn } from '@/utils/cn.js';

interface SettingRowProps {
  label: ReactNode;
  hint?: ReactNode;
  hintId?: string;
  disabled?: boolean;
  children: ReactNode;
  'data-testid'?: string;
}

export const SettingRow = ({
  label,
  hint,
  hintId,
  disabled,
  children,
  'data-testid': testId,
}: SettingRowProps) => {
  return (
    <div
      data-testid={testId}
      className={cn(
        'flex flex-col gap-2 border-b border-rule-s py-4 md:grid md:grid-cols-[minmax(0,1fr)_auto] md:items-center md:gap-8',
        disabled && 'cursor-not-allowed',
      )}
    >
      <div className="wrap-anywhere">
        <div
          data-testid={testId ? `${testId}-label` : undefined}
          className={cn('text-field font-medium', disabled ? 'text-ink-3' : 'text-ink')}
        >
          {label}
        </div>
        {hint ? (
          <div
            id={hintId}
            data-testid={testId ? `${testId}-hint` : undefined}
            className="mt-1 max-w-prose text-note text-ink-3"
          >
            {hint}
          </div>
        ) : null}
      </div>
      <div>{children}</div>
    </div>
  );
};
