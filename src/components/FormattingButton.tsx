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

export const FormattingButton = ({
  active, icon, label, ariaLabel, onPress, ...props
}: FormattingButtonProps) => {
  return (
    <ButtonBase
      {...props}
      aria-label={ariaLabel}
      title={icon ? ariaLabel : undefined}
      aria-pressed={active}
      onMouseDown={(event) => { event.preventDefault(); }}
      onClick={onPress}
      className="writer-formatting-button"
    >
      {icon ? <Icon icon={icon} /> : label}
    </ButtonBase>
  );
};
