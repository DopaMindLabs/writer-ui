import { forwardRef, type ButtonHTMLAttributes, type MouseEvent } from 'react';
import { cn } from '@/lib/cn.js';
import { SlotPrimitive } from '@/primitives/Slot.js';

export interface ButtonBaseProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Apply the button's behaviour to a single child, such as a router link. */
  asChild?: boolean;
}

const preventActivation = (event: MouseEvent<HTMLElement>) => {
  event.preventDefault();
  event.stopPropagation();
};

export const ButtonBase = forwardRef<HTMLButtonElement, ButtonBaseProps>(
  ({ asChild, type = 'button', disabled = false, className, ...props }, ref) => {
    const ariaDisabled = props['aria-disabled'];
    const blockActivation = disabled || ariaDisabled === true || ariaDisabled === 'true';
    const sharedProps = {
      ...props,
      ref,
      className: cn('writer-focus-ring', className),
      // Capture before the child's click handler or the router can act.
      onClickCapture: blockActivation ? preventActivation : props.onClickCapture,
    };

    if (asChild) {
      return (
        <SlotPrimitive
          {...sharedProps}
          aria-disabled={disabled || ariaDisabled}
          tabIndex={disabled ? -1 : props.tabIndex}
        />
      );
    }

    return <button {...sharedProps} type={type} disabled={disabled} />;
  },
);
ButtonBase.displayName = 'ButtonBase';
