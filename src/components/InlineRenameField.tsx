import { useId, type KeyboardEvent } from 'react';
import { TextField } from './TextField.js';
import { cn } from '../lib/cn.js';
import { eyebrowRecipe } from './recipes.js';

interface InlineRenameFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  onCommit: () => void;
  onKeyDown: (event: KeyboardEvent<HTMLInputElement>) => void;
  error: string | null;
  variant: 'heading' | 'item';
  testId?: string;
}

export const InlineRenameField = ({
  label, value, onChange, onCommit, onKeyDown, error, variant, testId,
}: InlineRenameFieldProps) => {
  const id = useId();
  const errorId = `${testId ?? id}-error`;
  const heading = variant === 'heading';
  return (
    <div className="flex min-w-0 flex-1 flex-col">
      <TextField
        variant="bare"
        autoFocus
        value={value}
        onChange={(event) => { onChange(event.target.value); }}
        onBlur={onCommit}
        onFocus={(event) => { event.currentTarget.select(); }}
        onKeyDown={onKeyDown}
        aria-label={label}
        aria-invalid={error !== null || undefined}
        aria-describedby={error !== null ? errorId : undefined}
        data-testid={testId && `${testId}-input`}
        className={heading ? cn(eyebrowRecipe({ tone: 'inherit' }), 'flex-1') : 'flex-1 py-1.5 text-[13px]'}
      />
      {error !== null && (
        <span
          id={errorId}
          role="alert"
          data-testid={testId && errorId}
          className={heading ? 'pt-0.5 font-sans text-[12px] text-danger' : 'pb-1 text-[12px] text-danger'}
        >
          {error}
        </span>
      )}
    </div>
  );
};
