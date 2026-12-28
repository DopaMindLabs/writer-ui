import { forwardRef, type InputHTMLAttributes } from '@/libs/react.js';
import { getFieldProps, type FieldOptions } from './fieldProps.js';

export interface InputBaseProps extends InputHTMLAttributes<HTMLInputElement>, FieldOptions {}

const choiceTypes = new Set(['checkbox', 'radio', 'file', 'color', 'range', 'button', 'submit', 'reset', 'image']);

export const InputBase = forwardRef<HTMLInputElement, InputBaseProps>(
  ({ type = 'text', ...props }, ref) => (
    <input
      ref={ref}
      type={type}
      {...getFieldProps(props, choiceTypes.has(type) ? 'choice' : 'text')}
    />
  ),
);
InputBase.displayName = 'InputBase';
