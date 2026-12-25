import { cn } from './cn.js';

export interface FormattingButtonProps {
  active?: boolean;
  label: string;
  ariaLabel: string;
  onPress: () => void;
}

export const FormattingButton = ({ active, label, ariaLabel, onPress }: FormattingButtonProps) => {
  return (
    <button
      type="button"
      aria-label={ariaLabel}
      aria-pressed={active ? 'true' : 'false'}
      onMouseDown={(e) => {
        e.preventDefault();
        if (e.button === 0) onPress();
      }}
      onClick={(event) => {
        // Keyboard and assistive activation have no preceding mouse press.
        if (event.detail === 0) onPress();
      }}
      className={cn(
        'inline-flex h-7 min-w-[28px] items-center justify-center px-1.5 font-sans text-[12px] text-ink-2 hover:bg-paper-2 hover:text-ink',
        active && 'bg-paper-2 text-ink',
      )}
    >
      {label}
    </button>
  );
};
