import { forwardRef } from '@/libs/react.js';
import { cn } from '@/utils/cn.js';
import { InputBase, type InputBaseProps } from '@/elements/InputBase.js';
import { editInputClass } from '@/elements/editFieldStyles.js';

export interface TextFieldProps extends Omit<InputBaseProps, 'size'> {
  variant?: 'baseline' | 'bare' | 'edit' | null;
}

export const TextField = forwardRef<HTMLInputElement, TextFieldProps>(
  ({ className, variant = 'baseline', ...props }, ref) => (
    <InputBase
      ref={ref}
      className={cn(
        variant === 'edit' ? editInputClass : 'writer-field text-field leading-tight',
        variant === 'baseline' && 'writer-field-line writer-field-padded',
        className,
      )}
      {...props}
    />
  ),
);
TextField.displayName = 'TextField';
