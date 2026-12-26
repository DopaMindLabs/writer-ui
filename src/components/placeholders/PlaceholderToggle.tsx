export const PlaceholderToggle = ({ on = false }: { on?: boolean }) => (
  <span aria-hidden className="writer-toggle" data-checked={on || undefined}>
    <span className="writer-toggle-thumb" />
  </span>
);
