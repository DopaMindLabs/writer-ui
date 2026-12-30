import { forwardRef, type KeyboardEvent } from '@/libs/react.js';
import { TextField } from './TextField.js';
import { cn } from '@/utils/cn.js';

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
          '-ms-px flex items-center gap-2 border-s-2 border-ink py-1',
          indented ? 'ps-7 pe-3' : 'px-5',
        )}
      >
        <TextField
          ref={ref}
          variant="bare"
          value={value}
          onValueChange={onChange}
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
