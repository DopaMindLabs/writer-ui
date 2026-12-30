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
      <div className="relative h-0.5 w-50 bg-rule">
        <div
          className="absolute start-0 top-0 h-full bg-ink"
          style={{ width: position }}
        />
        <div
          className="absolute top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rtl:translate-x-1/2 rounded-full bg-ink"
          style={{ insetInlineStart: position }}
        />
      </div>
      <span className="text-description text-ink">{endLabel}</span>
      {valueLabel && (
        <span className="ms-1 writer-caption">{valueLabel}</span>
      )}
    </div>
  );
};
