import { forwardRef, type AnchorHTMLAttributes } from '@/libs/react.js';
import { blockedActivation, isAriaDisabled } from './activation.js';

export interface AnchorProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  external?: boolean;
}

export const Anchor = forwardRef<HTMLAnchorElement, AnchorProps>(
  ({ href, external = /^https?:\/\//.test(href), target, rel, ...props }, ref) => (
    <a
      ref={ref}
      href={href}
      target={target ?? (external ? '_blank' : undefined)}
      rel={rel ?? (external ? 'noopener noreferrer' : undefined)}
      {...props}
      {...(isAriaDisabled(props['aria-disabled']) && blockedActivation)}
    />
  ),
);
Anchor.displayName = 'Anchor';
