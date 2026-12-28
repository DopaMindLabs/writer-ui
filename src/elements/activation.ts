import type { AriaAttributes, SyntheticEvent } from 'react';

export const isAriaDisabled = (value: AriaAttributes['aria-disabled']) =>
  value === true || value === 'true';

export const preventActivation = (event: SyntheticEvent) => {
  event.preventDefault();
  event.stopPropagation();
};

// Stop activation before a child handler or a router can act.
export const blockedActivation = {
  onClickCapture: preventActivation,
  onAuxClickCapture: preventActivation,
};
