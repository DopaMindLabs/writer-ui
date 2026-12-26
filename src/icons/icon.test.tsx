import { createRef } from 'react';
import userEvent from '@testing-library/user-event';
import { ChevronLeft } from './index.js';
import { render, screen } from '@testing-library/react';
import { Icon, IconButton } from './icon';

describe('Icon', () => {
  it('keeps a decorative icon out of the accessibility tree', () => {
    const { container } = render(<Icon icon={ChevronLeft} />);
    const svg = container.querySelector('svg');
    expect(svg).not.toBeNull();
    expect(svg!.getAttribute('aria-hidden')).toBe('true');
  });
});

describe('IconButton', () => {
  it('provides an accessible name and defaults to a non-submitting button', () => {
    render(<IconButton icon={ChevronLeft} label="Go back" />);
    const button = screen.getByRole('button', { name: 'Go back' });
    expect(button.getAttribute('type')).toBe('button');
  });

  it('allows the caller to override type', () => {
    render(<IconButton icon={ChevronLeft} label="Submit" type="submit" />);
    expect(
      screen.getByRole('button', { name: 'Submit' }).getAttribute('type'),
    ).toBe('submit');
  });

  it('omits aria-pressed when active is undefined', () => {
    render(<IconButton icon={ChevronLeft} label="Maybe" />);
    expect(
      screen.getByRole('button', { name: 'Maybe' }).hasAttribute('aria-pressed'),
    ).toBe(false);
  });

  it('sets aria-pressed when active is a boolean', () => {
    const { rerender } = render(
      <IconButton icon={ChevronLeft} label="Toggle" active={false} />,
    );
    expect(
      screen.getByRole('button', { name: 'Toggle' }).getAttribute('aria-pressed'),
    ).toBe('false');
    rerender(<IconButton icon={ChevronLeft} label="Toggle" active />);
    expect(
      screen.getByRole('button', { name: 'Toggle' }).getAttribute('aria-pressed'),
    ).toBe('true');
  });

  it('forwards refs to the underlying button', () => {
    const ref = createRef<HTMLButtonElement>();
    render(<IconButton ref={ref} icon={ChevronLeft} label="With ref" />);
    expect(ref.current).toBeInstanceOf(HTMLButtonElement);
    expect(ref.current?.getAttribute('aria-label')).toBe('With ref');
  });

  it('invokes onClick when clicked', async () => {
    const onClick = vi.fn();
    render(
      <IconButton icon={ChevronLeft} label="Click me" onClick={onClick} />,
    );
    await userEvent.click(screen.getByRole('button', { name: 'Click me' }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('does not invoke onClick when disabled', async () => {
    const onClick = vi.fn();
    render(
      <IconButton
        icon={ChevronLeft}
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
      <IconButton icon={ChevronLeft} label="Test" />,
    );
    expect(container).toMatchSnapshot();
  });
});

it('distinguishes an active tool from a disabled command', () => {
  render(<>
    <IconButton variant="tool" icon={ChevronLeft} label="Move" active />
    <IconButton variant="tool" icon={ChevronLeft} label="Back" disabled />
  </>);
  const move = screen.getByRole('button', { name: 'Move', pressed: true });
  expect(move).toHaveAttribute('title', 'Move');
  expect(move.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
  const back = screen.getByRole('button', { name: 'Back' });
  expect(back).toBeDisabled();
  expect(back).not.toHaveAttribute('aria-pressed');
});
