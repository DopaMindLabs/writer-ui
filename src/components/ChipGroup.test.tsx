import userEvent from '@testing-library/user-event';
import { render, screen } from '@testing-library/react';
import { ChipGroup } from './ChipGroup.js';

const intervals = [
  { label: 'Off', value: 0 },
  { label: '5 min', value: 5 },
  { label: '10 min', value: 10 },
];

const themes = [
  { label: 'Light', value: 'light' },
  { label: 'Dark', value: 'dark' },
] as const;

describe('ChipGroup', () => {
  it('names the group and marks the chip whose value matches', () => {
    render(<ChipGroup options={intervals} value={5} label="Interval" />);
    expect(screen.getByRole('group', { name: 'Interval' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '5 min', pressed: true })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Off', pressed: false })).toBeInTheDocument();
  });

  it('reports the chosen value for numbers and for names', async () => {
    const user = userEvent.setup();
    const onInterval = vi.fn<(value: number) => void>();
    const onTheme = vi.fn<(value: 'light' | 'dark') => void>();
    render(
      <>
        <ChipGroup options={intervals} value={0} onChange={onInterval} />
        <ChipGroup options={themes} value="light" onChange={onTheme} />
      </>,
    );
    await user.click(screen.getByRole('button', { name: '10 min' }));
    expect(onInterval).toHaveBeenCalledWith(10);
    await user.click(screen.getByRole('button', { name: 'Dark' }));
    expect(onTheme).toHaveBeenCalledWith('dark');
  });

  it('marks every chip in a list of values', () => {
    render(<ChipGroup options={intervals} value={[5, 10]} />);
    const pressed = screen.getAllByRole('button', { pressed: true });
    expect(pressed.map((chip) => chip.textContent)).toEqual(['5 min', '10 min']);
  });

  describe('snapshot', () => {
    it('should match the snapshot', () => {
      const { container } = render(
        <div>
          <ChipGroup options={themes} value="dark" label="Theme" />
          <ChipGroup options={intervals} value={5} label="Interval" />
        </div>,
      );
      expect(container).toMatchSnapshot();
    });
  });

  it('keeps unavailable chip options named and blocks selection', async () => {
    const onChange = vi.fn();
    render(<ChipGroup options={themes} value="light" onChange={onChange} aria-label="Theme" aria-disabled />);
    expect(screen.getByRole('group', { name: 'Theme' })).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Dark' }));
    expect(onChange).not.toHaveBeenCalled();
  });
});
