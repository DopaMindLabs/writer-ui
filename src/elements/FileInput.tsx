import { forwardRef } from '@/libs/react.js';
import { InputBase, type InputBaseProps } from './InputBase.js';

interface FileInputProps extends Omit<InputBaseProps, 'type' | 'value' | 'onChange' | 'onValueChange'> {
  onPick: (files: File[]) => void;
}

export const FileInput = forwardRef<HTMLInputElement, FileInputProps>(
  ({ onPick, ...props }, ref) => (
    <InputBase
      {...props}
      ref={ref}
      type="file"
      onChange={({ currentTarget }) => {
        const files = Array.from(currentTarget.files ?? []);
        // Allow the same file to be picked again, including after a failed scan.
        currentTarget.value = '';
        if (files.length > 0) onPick(files);
      }}
    />
  ),
);
FileInput.displayName = 'FileInput';
