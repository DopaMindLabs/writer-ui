import {
  forwardRef,
  useImperativeHandle,
  useRef,
  useState,
  type ChangeEvent,
  type InputHTMLAttributes,
} from 'react';
import { Search, X } from '@/icons/index.js';
import { cn } from '@/lib/cn.js';
import { IconButton } from './IconButton.js';

export interface SearchFieldProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  onClear?: () => void;
  /** Read out for the button that empties the field. */
  clearLabel: string;
  'data-testid'?: string;
}

const hasSearchTerm = (value: SearchFieldProps['value']) =>
  typeof value === 'string' && value.length > 0;

export const SearchField = forwardRef<HTMLInputElement, SearchFieldProps>(
  (
    {
      className, value, defaultValue, onChange, onClear, clearLabel,
      disabled, placeholder, ...props
    },
    ref,
  ) => {
    const inputRef = useRef<HTMLInputElement>(null);
    useImperativeHandle(ref, () => {
      if (!inputRef.current) throw new Error('SearchField input ref not attached');
      return inputRef.current;
    });

    const isControlled = value !== undefined;
    const [hasInput, setHasInput] = useState(() => hasSearchTerm(defaultValue));
    const showClear = !disabled && (isControlled ? hasSearchTerm(value) : hasInput);
    const testId = props['data-testid'];

    const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
      if (!isControlled) setHasInput(hasSearchTerm(event.target.value));
      onChange?.(event);
    };

    const handleClear = () => {
      const input = inputRef.current;
      if (input) {
        input.value = '';
        input.focus();
      }
      if (!isControlled) setHasInput(false);
      onClear?.();
    };

    return (
      <div className={cn('writer-field-line flex w-full items-center gap-2', className)}>
        <Search className={cn('size-3.5 shrink-0', disabled ? 'text-ink-4' : 'text-ink-3')} aria-hidden />
        <input
          ref={inputRef}
          type="search"
          value={value}
          defaultValue={defaultValue}
          onChange={handleChange}
          disabled={disabled}
          placeholder={placeholder}
          className="writer-field writer-field-padded text-field leading-tight [&::-webkit-search-cancel-button]:appearance-none"
          {...props}
        />
        {showClear && (
          <IconButton
            icon={X}
            label={clearLabel}
            iconSize="xs"
            onClick={handleClear}
            data-testid={testId && `${testId}-clear`}
            className="shrink-0"
          />
        )}
      </div>
    );
  },
);
SearchField.displayName = 'SearchField';
