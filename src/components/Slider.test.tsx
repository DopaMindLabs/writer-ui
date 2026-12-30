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
