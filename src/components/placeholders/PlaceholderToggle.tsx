import { cn } from '../../lib/cn.js';

export const PlaceholderToggle = ({ on = false }: { on?: boolean }) => {
  return (
    <span
      aria-hidden
      className={cn(
        'relative inline-block h-4 w-7 rounded-full border',
        on ? 'border-ink bg-ink' : 'border-rule bg-paper-2',
      )}
    >
      <span
        className={cn(
          'absolute top-[1px] h-3 w-3 rounded-full bg-paper transition-transform',
          on ? 'left-[1px] translate-x-3' : 'left-[1px] translate-x-0',
        )}
      />
    </span>
  );
};
