import type { ReactNode } from '@/libs/react.js';
export interface PopoverMenuItemProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  badge?: string | number;
  kbd?: string;
  danger?: boolean;
  muted?: boolean;
  disabled?: boolean;
  testId?: string;
}
