export interface PopoverMenuItemProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  badge?: string | number;
  kbd?: string;
  danger?: boolean;
  muted?: boolean;
  disabled?: boolean;
  testId?: string;
}
