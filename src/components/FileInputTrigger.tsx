import { useRef, type ChangeEvent, type ReactNode } from 'react';

export interface FileInputTriggerProps {
  accept?: string;
  capture?: 'user' | 'environment';
  multiple?: boolean;
  disabled?: boolean;
  onPick: (files: File[]) => void;
  children: (open: () => void) => ReactNode;
  /** Expose a labelled native input to assistive technology alongside the trigger. */
  'aria-label'?: string;
  'data-testid'?: string;
}

export const FileInputTrigger = ({
  accept,
  capture,
  multiple = false,
  disabled = false,
  onPick,
  children,
  'data-testid': testId,
  'aria-label': label,
}: FileInputTriggerProps) => {
  const inputRef = useRef<HTMLInputElement>(null);

  const open = () => {
    if (disabled) return;
    inputRef.current?.click();
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files ? Array.from(e.target.files) : [];
    e.target.value = '';
    if (files.length > 0) onPick(files);
  };

  return (
    <>
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        capture={capture}
        multiple={multiple}
        disabled={disabled}
        onChange={handleChange}
        data-testid={testId}
        aria-label={label}
        className={label ? 'sr-only' : 'hidden'}
        tabIndex={-1}
        aria-hidden={label ? undefined : true}
      />
      {children(open)}
    </>
  );
};
