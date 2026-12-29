import { cn } from '@/utils/cn.js';
import { Icon, type IconSource } from '@/elements/Icon.js';
import { ButtonBase } from '@/elements/ButtonBase.js';

export type FormattingButtonProps = {
  active?: boolean;
  ariaLabel: string;
  onPress: () => void;
} & (
  | { icon: IconSource; label?: never }
  | { label: string; icon?: never }
);

export const FormattingButton = ({ active = false, icon, label, ariaLabel, onPress }: FormattingButtonProps) => {
  return (
    <ButtonBase
      aria-label={ariaLabel}
      title={icon ? ariaLabel : undefined}
      aria-pressed={active}
      onMouseDown={(e) => {
        e.preventDefault();
        if (e.button === 0) onPress();
      }}
      onClick={(event) => {
        // Keyboard and assistive activation have no preceding mouse press.
        if (event.detail === 0) onPress();
      }}
      className={cn(
        'inline-flex h-(--writer-control-sm) min-w-(--writer-control-sm) items-center justify-center px-1.5 text-caption text-ink-2 hover:bg-paper-2 hover:text-ink',
        active && 'bg-paper-2 text-ink',
      )}
    >
      {icon ? <Icon icon={icon} /> : label}
    </ButtonBase>
  );
};
