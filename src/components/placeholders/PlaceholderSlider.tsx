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
}) => {
  const position = `${String(percentage)}%`;
  return (
    <div className="flex items-center gap-3">
      <span className="text-body-xs text-ink-3">{startLabel}</span>
      <div className="relative h-[2px] w-[200px] bg-rule">
        <div
          className="absolute left-0 top-0 h-full bg-ink"
          style={{ width: position }}
        />
        <div
          className="absolute -top-[5px] h-3 w-3 -translate-x-1/2 rounded-full bg-ink"
          style={{ left: position }}
        />
      </div>
      <span className="text-description text-ink">{endLabel}</span>
      {valueLabel && (
        <span className="ml-1 writer-caption">{valueLabel}</span>
      )}
    </div>
  );
};
