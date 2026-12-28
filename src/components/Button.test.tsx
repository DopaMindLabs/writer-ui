import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Button } from './Button.js';

describe('Button', () => {
  it('runs the action without submitting a form by default', async () => {
    const onClick = vi.fn();
    const onSubmit = vi.fn();
    render(<form onSubmit={onSubmit}><Button onClick={onClick}>Preview</Button></form>);
    await userEvent.click(screen.getByRole('button', { name: 'Preview' }));
    expect(onClick).toHaveBeenCalledOnce();
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('submits the form when explicitly requested', async () => {
    const onSubmit = vi.fn((event: React.SyntheticEvent) => event.preventDefault());
    render(<form onSubmit={onSubmit}><Button type="submit">Save</Button></form>);
    await userEvent.click(screen.getByRole('button', { name: 'Save' }));
    expect(onSubmit).toHaveBeenCalledOnce();
  });

  it('ignores clicks when disabled', async () => {
    const onClick = vi.fn();
    render(<Button disabled onClick={onClick}>Save</Button>);
    const save = screen.getByRole('button', { name: 'Save' });
    expect(save).toBeDisabled();
    await userEvent.click(save);
    expect(onClick).not.toHaveBeenCalled();
  });

  it('preserves the link destination when used with an anchor', () => {
    render(<Button asChild><a href="/help">Help</a></Button>);
    expect(screen.getByRole('link', { name: 'Help' })).toHaveAttribute('href', '/help');
  });

  describe('snapshot', () => {
    it('should match the snapshot across kinds, sizes and states', () => {
      const { container } = render(
        <div>
          <Button kind="primary">primary</Button>
          <Button kind="secondary">secondary</Button>
          <Button kind="ghost">ghost</Button>
          <Button kind="dangerous">dangerous</Button>
          <Button size="sm">small</Button>
          <Button size="md">medium</Button>
          <Button size="lg">large</Button>
          <Button kind="ghost" size="sm">
            ghost small
          </Button>
          <Button disabled>disabled</Button>
        </div>,
      );
      expect(container).toMatchSnapshot();
    });
  });
});
