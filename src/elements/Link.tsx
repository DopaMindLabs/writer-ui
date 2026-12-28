import { forwardRef } from '@/libs/react.js';
import {
  RouterLink,
  RouterNavLink,
  type RouterLinkProps,
  type RouterNavLinkProps,
} from '@/libs/router.js';
import { Anchor, type AnchorProps } from './Anchor.js';
import { blockedActivation, isAriaDisabled } from './activation.js';
import { cn } from '@/utils/cn.js';
import { buttonRecipe, type ButtonKind, type ButtonSize } from './Button.recipe.js';

interface CommonProps {
  kind?: ButtonKind;
  size?: ButtonSize;
  className?: string;
  activeClassName?: string;
  activeKind?: ButtonKind;
  end?: RouterNavLinkProps['end'];
}

type InternalLinkProps = CommonProps &
  Omit<RouterLinkProps, 'className'> & {
    to: RouterLinkProps['to'];
    href?: never;
  };

type ExternalLinkProps = CommonProps & AnchorProps & { to?: never };

export type LinkProps = InternalLinkProps | ExternalLinkProps;

export const Link = forwardRef<HTMLAnchorElement, LinkProps>((props, ref) => {
  const {
    kind,
    size,
    className,
    activeClassName,
    activeKind,
    end,
    ...rest
  } = props;
  const baseClasses = kind ? buttonRecipe({ kind, size }) : undefined;

  if (rest.to !== undefined) {
    const { to, ...routerRest } = rest;
    const linkProps = isAriaDisabled(routerRest['aria-disabled'])
      ? { ...routerRest, ...blockedActivation }
      : routerRest;
    const hasActiveBehavior =
      activeClassName !== undefined || activeKind !== undefined;

    if (hasActiveBehavior) {
      return (
        <RouterNavLink
          ref={ref}
          to={to}
          end={end}
          className={({ isActive }) =>
            cn(
              isActive && activeKind
                ? buttonRecipe({ kind: activeKind, size })
                : baseClasses,
              className,
              isActive ? activeClassName : undefined,
            )
          }
          {...linkProps}
        />
      );
    }

    return (
      <RouterLink
        ref={ref}
        to={to}
        className={cn(baseClasses, className)}
        {...linkProps}
      />
    );
  }

  return <Anchor ref={ref} {...rest} className={cn(baseClasses, className)} />;
});
Link.displayName = 'Link';
