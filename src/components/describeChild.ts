import { cloneElement, isValidElement, type AriaAttributes, type ReactNode } from '@/libs/react.js';

/** Points a field at its hint and error, keeping any description it already has. */
export const describeChild = (children: ReactNode, ids: readonly string[]): ReactNode => {
  if (ids.length === 0 || !isValidElement<AriaAttributes>(children)) return children;
  const describedBy = [children.props['aria-describedby'], ...ids].filter(Boolean).join(' ');
  return cloneElement(children, { 'aria-describedby': describedBy });
};
