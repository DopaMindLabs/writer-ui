import { createRef } from 'react';
import userEvent from '@testing-library/user-event';
import { render, screen } from '@testing-library/react';
import { ChevronLeftIcon } from '@/elements/icons/index.js';
import { IconButton } from './IconButton.js';

describe('IconButton', () => {
  it('provides an accessible name and defaults to a non-submitting button', () => {
    render(<IconButton icon={ChevronLeftIcon} label="Go back" />);
    const button = screen.getByRole('button', { name: 'Go back' });
    expect(button.getAttribute('type')).toBe('button');
  });

  it('allows the caller to override type', () => {
    render(<IconButton icon={ChevronLeftIcon} label="Submit" type="submit" />);
    expect(
      screen.getByRole('button', { name: 'Submit' }).getAttribute('type'),
    ).toBe('submit');
  });

  it('omits aria-pressed when active is undefined', () => {
    render(<IconButton icon={ChevronLeftIcon} label="Maybe" />);
    expect(
      screen.getByRole('button', { name: 'Maybe' }).hasAttribute('aria-pressed'),
    ).toBe(false);
  });

  it('sets aria-pressed when active is a boolean', () => {
    const { rerender } = render(
      <IconButton icon={ChevronLeftIcon} label="Toggle" active={false} />,
    );
    expect(
      screen.getByRole('button', { name: 'Toggle' }).getAttribute('aria-pressed'),
    ).toBe('false');
    rerender(<IconButton icon={ChevronLeftIcon} label="Toggle" active />);
    expect(
      screen.getByRole('button', { name: 'Toggle' }).getAttribute('aria-pressed'),
    ).toBe('true');
  });

  it('forwards refs to the underlying button', () => {
    const ref = createRef<HTMLButtonElement>();
    render(<IconButton ref={ref} icon={ChevronLeftIcon} label="With ref" />);
    expect(ref.current).toBeInstanceOf(HTMLButtonElement);
    expect(ref.current?.getAttribute('aria-label')).toBe('With ref');
  });

  it('invokes onClick when clicked', async () => {
    const onClick = vi.fn();
    render(
      <IconButton icon={ChevronLeftIcon} label="Click me" onClick={onClick} />,
    );
    await userEvent.click(screen.getByRole('button', { name: 'Click me' }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('does not invoke onClick when disabled', async () => {
    const onClick = vi.fn();
    render(
      <IconButton
        icon={ChevronLeftIcon}
        label="Disabled"
        onClick={onClick}
        disabled
      />,
    );
    await userEvent.click(screen.getByRole('button', { name: 'Disabled' }));
    expect(onClick).not.toHaveBeenCalled();
  });

  it('renders default sm/sm variant', () => {
    const { container } = render(
      <IconButton icon={ChevronLeftIcon} label="Test" />,
    );
    expect(container).toMatchSnapshot();
  });
});

it('distinguishes an active tool from a disabled command', () => {
  render(<>
    <IconButton variant="tool" icon={ChevronLeftIcon} label="Move" active />
    <IconButton variant="tool" icon={ChevronLeftIcon} label="Back" disabled />
  </>);
  const move = screen.getByRole('button', { name: 'Move', pressed: true });
  expect(move).toHaveAttribute('title', 'Move');
  expect(move.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
  const back = screen.getByRole('button', { name: 'Back' });
  expect(back).toBeDisabled();
  expect(back).not.toHaveAttribute('aria-pressed');
});
