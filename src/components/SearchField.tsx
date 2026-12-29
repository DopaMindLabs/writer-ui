import {
  forwardRef,
  useImperativeHandle,
  useRef,
  useState,
} from '@/libs/react.js';
import { cn } from '@/utils/cn.js';
import { IconButton } from './IconButton.js';
import { isAriaDisabled } from '@/elements/activation.js';
import type { InputBaseProps } from '@/elements/InputBase.js';
import { Icon } from '@/elements/Icon.js';
import { CloseIcon, SearchIcon } from '@/elements/icons/index.js';
import { TextField } from './TextField.js';

export interface SearchFieldProps
  extends Omit<InputBaseProps, 'type'> {
  onClear?: () => void;
  clearLabel: string;
  'data-testid'?: string;
}

const hasSearchTerm = (value: SearchFieldProps['value']) =>
  typeof value === 'string' && value.length > 0;

export const SearchField = forwardRef<HTMLInputElement, SearchFieldProps>(
  (
    {
      className, value, defaultValue, onValueChange, onClear, clearLabel,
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
    const canClear = !disabled && !props.readOnly && !isAriaDisabled(props['aria-disabled']);
    const showClear = canClear && (isControlled ? hasSearchTerm(value) : hasInput);
    const testId = props['data-testid'];

    const handleValueChange = (term: string) => {
      if (!isControlled) setHasInput(hasSearchTerm(term));
      onValueChange?.(term);
    };

    const handleClear = () => {
      const input = inputRef.current;
      if (input) {
        input.value = '';
        input.focus();
      }
      handleValueChange('');
      onClear?.();
    };

    return (
      <div className={cn('writer-field-line flex w-full items-center gap-2', className)}>
        <Icon icon={SearchIcon} className={cn('shrink-0', disabled ? 'text-ink-4' : 'text-ink-3')} />
        <TextField
          variant="bare"
          ref={inputRef}
          type="search"
          value={value}
          defaultValue={defaultValue}
          onValueChange={handleValueChange}
          disabled={disabled}
          placeholder={placeholder}
          className="writer-field-padded [&::-webkit-search-cancel-button]:appearance-none"
          {...props}
        />
        {showClear && (
          <IconButton
            icon={CloseIcon}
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
