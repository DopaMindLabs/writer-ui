import userEvent from '@testing-library/user-event';
import { render, screen } from '@testing-library/react';
import { PillToggle } from './PillToggle.js';

describe('PillToggle', () => {
  it('fires onToggle when clicked', async () => {
    const user = userEvent.setup();
    const onToggle = vi.fn();
    render(<PillToggle on={false} onToggle={onToggle} label="Focus" />);
    await user.click(screen.getByRole('switch', { name: 'Focus' }));
    expect(onToggle).toHaveBeenCalledOnce();
  });

  it('exposes the checked state to assistive technology', () => {
    render(<PillToggle on onToggle={() => {}} label="Floating toolbar" size="md" />);
    const toggle = screen.getByRole('switch', { name: 'Floating toolbar' });
    expect(toggle).toHaveAttribute('aria-checked', 'true');
  });

  it('renders off and on states', () => {
    const { container } = render(
      <div>
        <PillToggle on={false} onToggle={() => {}} label="Focus mode" />
        <PillToggle on onToggle={() => {}} label="Floating toolbar" />
      </div>,
    );
    expect(container).toMatchSnapshot();
  });
});
