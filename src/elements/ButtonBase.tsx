import { forwardRef, type ButtonHTMLAttributes } from '@/libs/react.js';
import { cn } from '@/utils/cn.js';
import { blockedActivation, isAriaDisabled } from './activation.js';
import { Slot } from '@/libs/radix/Slot.js';

export interface ButtonBaseProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Apply the button's behaviour to a single child, such as a router link. */
  asChild?: boolean;
}

export const ButtonBase = forwardRef<HTMLButtonElement, ButtonBaseProps>(
  ({ asChild, type = 'button', disabled = false, className, ...props }, ref) => {
    const ariaDisabled = props['aria-disabled'];
    const blockActivation = disabled || isAriaDisabled(ariaDisabled);
    const sharedProps = {
      ...props,
      ref,
      className: cn('writer-focus-ring', className),
      ...(blockActivation && blockedActivation),
    };

    if (asChild) {
      return (
        <Slot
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
