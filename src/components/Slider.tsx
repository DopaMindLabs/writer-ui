import { InputBase } from '@/elements/InputBase.js';
import { cn } from '@/utils/cn.js';
import { SliderTrack, type SliderTrackKind } from './SliderTrack.js';

export interface SliderProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  /** The value with its unit, shown above the track and spoken. */
  valueLabel?: string;
  /** `wedge` for a size, `centre` for more or less than normal, `opacity` for how see-through a colour is. */
  track?: SliderTrackKind;
  /** The colour an opacity track fades to. */
  colour?: string;
  /** The row around the slider already shows its name and value. */
  hideLabel?: boolean;
  disabled?: boolean;
  className?: string;
}

/** The native range input lies over the drawing, so the keyboard, touch and screen readers all work. */
export const Slider = ({
  label,
  value,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  valueLabel = String(value),
  track = 'line',
  colour,
  hideLabel = false,
  disabled,
  className,
}: SliderProps) => (
  <div className={cn('writer-slider', className)}>
    {!hideLabel && (
      <div aria-hidden className="flex justify-between gap-3 text-caption">
        <span className="text-ink-2">{label}</span>
        <span className="tabular-nums text-ink-3">{valueLabel}</span>
      </div>
    )}
    <div className="relative">
      <InputBase
        type="range"
        aria-label={label}
        aria-valuetext={valueLabel}
        value={value}
        min={min}
        max={max}
        step={step}
        disabled={disabled}
        onValueChange={(next) => { onChange(Number(next)); }}
        className="writer-slider-input"
      />
      <SliderTrack position={(value - min) / (max - min)} kind={track} colour={colour} />
    </div>
  </div>
);
