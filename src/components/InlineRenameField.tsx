import { useId, type KeyboardEvent } from 'react';
import { StatusGlyph } from './StatusGlyph.js';
import { TextField } from './TextField.js';
import { cn } from '@/lib/cn.js';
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
        className={cn(
          'flex-1 border-b border-ink focus-visible:outline-none',
          heading ? eyebrowRecipe({ tone: 'inherit' }) : 'py-1.5 text-control',
        )}
      />
      {error !== null && (
        <StatusGlyph
          kind="error"
          id={errorId}
          role="alert"
          data-testid={testId && errorId}
          className={heading ? 'pt-0.5' : 'pb-1'}
        >
          {error}
        </StatusGlyph>
      )}
    </div>
  );
};
