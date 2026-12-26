import { forwardRef, type KeyboardEvent } from 'react';
import { TextField } from './TextField.js';
import { cn } from '@/lib/cn.js';

interface SidebarInputProps {
  label: string;
  placeholder: string;
  testId?: string;
  rowTestId?: string;
  value: string;
  indented?: boolean;
  onChange: (value: string) => void;
  onKeyDown: (e: KeyboardEvent<HTMLInputElement>) => void;
  onBlur: () => void;
}

export const SidebarInput = forwardRef<HTMLInputElement, SidebarInputProps>(
  ({ label, placeholder, testId, rowTestId, value, indented = false, onChange, onKeyDown, onBlur }, ref) => {
    return (
      <div
        data-testid={rowTestId}
        className={cn(
          '-ml-px flex items-center gap-2 border-l-2 border-ink py-1',
          indented ? 'pl-7 pr-3' : 'px-5',
        )}
      >
        <TextField
          ref={ref}
          variant="bare"
          value={value}
          onChange={(e) => { onChange(e.target.value); }}
          onKeyDown={onKeyDown}
          onBlur={onBlur}
          placeholder={placeholder}
          aria-label={label}
          data-testid={testId}
          className="flex-1 text-control"
        />
      </div>
    );
  },
);
SidebarInput.displayName = 'SidebarInput';
