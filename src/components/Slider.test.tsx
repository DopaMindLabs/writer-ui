import { fireEvent, render, screen } from '@testing-library/react';
import { Slider } from './Slider.js';

it('names the value with its unit and reports a new one', () => {
  const onChange = vi.fn();
  render(<Slider label="Stroke width" value={22} min={1} max={40} valueLabel="22 px" onChange={onChange} />);
  const slider = screen.getByRole('slider', { name: 'Stroke width' });
  expect(slider).toHaveAttribute('aria-valuetext', '22 px');
  fireEvent.change(slider, { target: { value: '23' } });
  expect(onChange).toHaveBeenCalledWith(23);
});

it('keeps its name when the visible label is hidden', () => {
  render(<Slider label="Text size" hideLabel value={16} onChange={vi.fn()} />);
  expect(screen.queryByText('Text size')).not.toBeInTheDocument();
  expect(screen.getByRole('slider', { name: 'Text size' })).toBeInTheDocument();
});

it.each(['line', 'wedge', 'centre', 'opacity'] as const)('matches the snapshot with a %s track', (track) => {
  const { container } = render(<Slider label="Size" track={track} value={40} onChange={vi.fn()} />);
  expect(container).toMatchSnapshot();
});

it.each([
  { min: 0, max: 100, step: 1, value: 180, expected: 100, position: 1 },
  { min: 0, max: 100, step: 1, value: -15, expected: 0, position: 0 },
  { min: 2, max: 2, step: 1, value: 2, expected: 2, position: 0 },
  { min: 2, max: 0, step: 1, value: 1, expected: 2, position: 0 },
  { min: 0, max: 100, step: 10, value: 22, expected: 20, position: 0.2 },
  { min: 1, max: 10, step: 5, value: 10, expected: 6, position: 5 / 9 },
  { min: -5, max: 5, step: 0.1, value: 0.12, expected: 0.1, position: 0.51 },
])('keeps the input, label and thumb in sync for $value between $min and $max', ({
  min, max, step, value, expected, position,
}) => {
  const onChange = vi.fn();
  const { container } = render(
    <Slider label="Size" min={min} max={max} step={step} value={value} onChange={onChange} />,
  );
  const input = screen.getByRole('slider');
  expect(input).toHaveValue(String(expected));
  expect(input).toHaveAttribute('aria-valuetext', String(expected));
  expect(screen.getByText(String(expected))).toBeInTheDocument();
  const track = container.querySelector<HTMLElement>('.writer-slider-track');
  expect(Number(track?.style.getPropertyValue('--writer-slider-position'))).toBeCloseTo(position);
  expect(onChange).not.toHaveBeenCalled();
});
