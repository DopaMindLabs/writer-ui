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

const decimalPlaces = (value: number) => {
  const [digits, exponent = '0'] = String(value).split('e');
  const fraction = digits.split('.')[1] ?? '';
  return Math.max(0, fraction.length - Number(exponent));
};

// Match the native range's nearest valid step, including a maximum between steps.
const getSliderValue = (value: number, min: number, max: number, step: number) => {
  if (max <= min) return min;
  const target = Number.isFinite(value) ? value : min + (max - min) / 2;
  // Avoid rounding a fractional step down when its binary value is just below a boundary.
  const stepsFromMin = (amount: number) => Number(((amount - min) / step).toPrecision(15));
  const lastStep = Math.floor(stepsFromMin(max));
  const nearestStep = Math.round(stepsFromMin(target));
  const index = Math.max(0, Math.min(lastStep, nearestStep));
  const precision = Math.max(decimalPlaces(min), decimalPlaces(step));
  return Number((min + index * step).toFixed(Math.min(precision, 100)));
};

/** The native range input lies over the drawing, so the keyboard, touch and screen readers all work. */
export const Slider = ({
  label,
  value,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  valueLabel,
  track = 'line',
  colour,
  hideLabel = false,
  disabled,
  className,
}: SliderProps) => {
  const stepSize = step > 0 && Number.isFinite(step) ? step : 1;
  const currentValue = getSliderValue(value, min, max, stepSize);
  const displayValue = valueLabel ?? String(currentValue);
  const position = max > min ? (currentValue - min) / (max - min) : 0;
  return (
    <div className={cn('writer-slider', className)}>
      {!hideLabel && (
        <div aria-hidden className="flex justify-between gap-3 text-caption">
          <span className="text-ink-2">{label}</span>
          <span className="tabular-nums text-ink-3">{displayValue}</span>
        </div>
      )}
      <div className="relative">
        <InputBase
          type="range"
          aria-label={label}
          aria-valuetext={displayValue}
          value={currentValue}
          min={min}
          max={Math.max(min, max)}
          step={stepSize}
          disabled={disabled}
          onValueChange={(next) => { onChange(Number(next)); }}
          className="writer-slider-input"
        />
        <SliderTrack position={position} kind={track} colour={colour} />
      </div>
    </div>
  );
};
