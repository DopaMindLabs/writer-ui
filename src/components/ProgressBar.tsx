import { cn } from '@/utils/cn.js';

export interface ProgressBarProps {
  label: string;
  value: number;
  max?: number;
  /** Spoken in place of a percentage, for example "8 of 11 minutes". */
  valueText?: string;
  className?: string;
}

export const ProgressBar = ({ label, value, max = 100, valueText, className }: ProgressBarProps) => (
  <progress
    aria-label={label}
    aria-valuetext={valueText}
    value={value}
    max={max}
    className={cn('writer-progress', className)}
  />
);
