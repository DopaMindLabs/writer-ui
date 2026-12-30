import { describe, it, expect, vi } from 'vitest';
import { fireEvent } from '@testing-library/react';
import { render, screen } from '@testing-library/react';
import { DateField } from './DateField.js';

const EPOCH = new Date(2026, 2, 14).getTime();

describe('DateField', () => {
  it('renders a date input reflecting the epoch value', () => {
    render(<DateField aria-label="Due date" value={EPOCH} onChange={vi.fn()} />);
    const input = screen.getByLabelText('Due date');
    expect(input).toHaveAttribute('type', 'date');
    expect(input).toHaveValue('2026-03-14');
  });

  it('emits epoch ms when a date is picked', () => {
    const onChange = vi.fn();
    render(<DateField aria-label="Due date" onChange={onChange} />);
    fireEvent.change(screen.getByLabelText('Due date'), {
      target: { value: '2026-03-14' },
    });
    expect(onChange).toHaveBeenCalledWith(EPOCH);
  });

  it('emits undefined when cleared', () => {
    const onChange = vi.fn();
    render(<DateField aria-label="Due date" value={EPOCH} onChange={onChange} />);
    fireEvent.change(screen.getByLabelText('Due date'), {
      target: { value: '' },
    });
    expect(onChange).toHaveBeenCalledWith(undefined);
  });

  it('forwards min as a date string', () => {
    render(<DateField aria-label="Due date" min={EPOCH} onChange={vi.fn()} />);
    expect(screen.getByLabelText('Due date')).toHaveAttribute('min', '2026-03-14');
  });

  it('supports the disabled state', () => {
    render(<DateField aria-label="Due date" disabled onChange={vi.fn()} />);
    expect(screen.getByLabelText('Due date')).toBeDisabled();
  });

  it('preserves years below 100 when editing a historical date', () => {
    const onChange = vi.fn();
    const date = new Date(2026, 2, 14);
    date.setFullYear(42);
    render(<DateField aria-label="Date" value={date.getTime()} onChange={onChange} />);
    const input = screen.getByLabelText('Date');
    expect(input).toHaveValue('0042-03-14');
    fireEvent.change(input, { target: { value: '0042-03-15' } });
    date.setDate(15);
    expect(onChange).toHaveBeenCalledExactlyOnceWith(date.getTime());
  });
});
