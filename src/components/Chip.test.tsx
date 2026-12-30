import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Chip } from './Chip.js';

describe('Chip', () => {
  it('renders children with aria-pressed=false when inactive', () => {
    render(<Chip>label</Chip>);
    const button = screen.getByRole('button', { name: 'label' });
    expect(button).toHaveAttribute('aria-pressed', 'false');
    expect(button).toHaveAttribute('type', 'button');
  });

  it('reflects active state via aria-pressed=true', () => {
    render(<Chip active>on</Chip>);
    expect(screen.getByRole('button', { name: 'on' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
  });

  it('fires onClick', async () => {
    const onClick = vi.fn();
    render(<Chip onClick={onClick}>tap</Chip>);
    await userEvent.click(screen.getByRole('button'));
    expect(onClick).toHaveBeenCalledOnce();
  });

  it('accepts a submit action and a disabled state', () => {
    render(
      <Chip type="submit" disabled>
        submit
      </Chip>,
    );
    const button = screen.getByRole('button', { name: 'submit' });
    expect(button).toHaveAttribute('type', 'submit');
    expect(button).toBeDisabled();
  });

  describe('snapshot', () => {
    it('should match the snapshot across active and disabled states', () => {
      const { container } = render(
        <div>
          <Chip>rest</Chip>
          <Chip active>active</Chip>
          <Chip disabled>disabled</Chip>
          <Chip active disabled>
            active disabled
          </Chip>
        </div>,
      );
      expect(container).toMatchSnapshot();
    });
  });
});
