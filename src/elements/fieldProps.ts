import type { AriaAttributes, ChangeEventHandler, KeyboardEvent } from '@/libs/react.js';
import { blockedActivation, isAriaDisabled, preventActivation } from './activation.js';

export interface FieldOptions {
  error?: boolean;
  onValueChange?: (value: string) => void;
}

type FieldElement = HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;

interface FieldProps extends FieldOptions, AriaAttributes {
  onChange?: ChangeEventHandler<FieldElement>;
}

// Native selects, checkboxes and radios have no read-only mode.
const blockedChoice = {
  ...blockedActivation,
  onMouseDownCapture: preventActivation,
  onKeyDownCapture: (event: KeyboardEvent) => {
    if (event.key === 'Tab' || event.key === 'Escape' || event.metaKey || event.ctrlKey) return;
    preventActivation(event);
  },
};

export const getFieldProps = <Props extends FieldProps>(
  { error, onValueChange, onChange, ...props }: Props,
  kind: 'text' | 'choice' = 'text',
) => {
  const attributes = { 'aria-invalid': error ? true : undefined, ...props };
  if (isAriaDisabled(props['aria-disabled'])) {
    return {
      ...attributes,
      ...(kind === 'choice' ? blockedChoice : { readOnly: true }),
      onChange: preventActivation,
    };
  }

  if (!onValueChange) return { ...attributes, onChange };

  const reportChange: ChangeEventHandler<FieldElement> = (event) => {
    const value = event.currentTarget.value;
    onChange?.(event);
    onValueChange(value);
  };
  return { ...attributes, onChange: reportChange };
};
