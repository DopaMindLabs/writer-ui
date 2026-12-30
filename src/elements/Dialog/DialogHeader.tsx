import type { HTMLAttributes } from '@/libs/react.js';
import { cn } from '@/utils/cn.js';

export const DialogHeader = ({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) => {
  return (
    <div
      className={cn(
        'flex flex-col space-y-1.5 pe-(--writer-control-sm) text-center sm:text-start',
        className,
      )}
      {...props}
    />
  );
};
