import { SliderTrack } from '@/components/SliderTrack.js';

export const PlaceholderSlider = ({
  percentage = 50,
  startLabel,
  endLabel,
  valueLabel,
}: {
  percentage?: number;
  startLabel: string;
  endLabel: string;
  valueLabel?: string;
}) => (
  <div className="flex items-center gap-3">
    <span className="text-body-xs text-ink-3">{startLabel}</span>
    <div className="w-[200px]"><SliderTrack position={percentage / 100} /></div>
    <span className="text-description text-ink">{endLabel}</span>
    {valueLabel && (
      <span className="ml-1 writer-caption">{valueLabel}</span>
    )}
  </div>
);
