import type { IconSource } from './Icon.js';
import { CheckIcon, CloseIcon, InfoIcon, WarningIcon } from '@/elements/icons/index.js';

export type StatusKind = 'error' | 'warning' | 'success' | 'info';

export const STATUS_ICON: Record<StatusKind, IconSource> = {
  error: CloseIcon,
  warning: WarningIcon,
  success: CheckIcon,
  info: InfoIcon,
};

/** Icons on the page take the brighter base step; the text beside them takes the role's text step. */
export const STATUS_ICON_TONE: Record<StatusKind, string> = {
  error: 'text-danger-base',
  warning: 'text-warning-base',
  success: 'text-success-base',
  info: 'text-info-base',
};

/** The same icons on the role's coloured box, where `base` can be hard to see. */
export const STATUS_ICON_TONE_ON_BG: Record<StatusKind, string> = {
  error: 'text-danger-bg-icon',
  warning: 'text-warning-bg-icon',
  success: 'text-success-bg-icon',
  info: 'text-info-bg-icon',
};
