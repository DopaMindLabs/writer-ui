import type { AriaAttributes, KeyboardEvent, SyntheticEvent } from '@/libs/react.js';

export const isAriaDisabled = (value: AriaAttributes['aria-disabled']) =>
  value === true || value === 'true';

export const preventActivation = (event: SyntheticEvent) => {
  event.preventDefault();
  event.stopPropagation();
};

// Radix triggers can open before click. Keep browser focus and Tab navigation intact.
const blockPress = (event: SyntheticEvent) => { event.stopPropagation(); };

const blockActivationKey = (event: KeyboardEvent) => {
  const opensMenu = event.key === 'ArrowDown' && event.currentTarget.getAttribute('aria-haspopup') === 'menu';
  if (event.key === 'Enter' || event.key === ' ' || opensMenu) preventActivation(event);
};

export const blockedActivation = {
  onPointerDownCapture: blockPress,
  onMouseDownCapture: blockPress,
  onKeyDownCapture: blockActivationKey,
  onClickCapture: preventActivation,
  onAuxClickCapture: preventActivation,
};
