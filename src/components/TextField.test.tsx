import { render } from '@testing-library/react';
import { TextField } from './TextField.js';

describe('TextField', () => {
  describe('rendering', () => {
    it('should render with the given placeholder', () => {
      const { getByTestId } = render(
        <TextField data-testid="tf-rest" placeholder="title…" />,
      );
      expect(getByTestId('tf-rest')).toHaveAttribute('placeholder', 'title…');
    });

    it('should render with a default value when uncontrolled', () => {
      const { getByTestId } = render(
        <TextField data-testid="tf-filled" defaultValue="On reading slowly" />,
      );
      expect(getByTestId('tf-filled')).toHaveValue('On reading slowly');
    });

    it('should render type=text by default', () => {
      const { getByTestId } = render(<TextField data-testid="tf-type" />);
      expect(getByTestId('tf-type')).toHaveAttribute('type', 'text');
    });

    it('should accept and render an explicit type prop', () => {
      const { getByTestId } = render(
        <TextField data-testid="tf-email" type="email" />,
      );
      expect(getByTestId('tf-email')).toHaveAttribute('type', 'email');
    });
  });

  describe('variants', () => {
    it('should still aria-invalid in the bare variant when error is set', () => {
      const { getByTestId } = render(
        <TextField data-testid="tf-bare-error" variant="bare" error />,
      );
      expect(getByTestId('tf-bare-error')).toHaveAttribute(
        'aria-invalid',
        'true',
      );
    });

    it('disables the field when disabled', () => {
      const { getByTestId } = render(
        <TextField data-testid="tf-disabled" disabled />,
      );
      const el = getByTestId('tf-disabled');
      expect(el).toBeDisabled();
    });

    it('announces an invalid value when there is an error', () => {
      const { getByTestId } = render(
        <TextField data-testid="tf-error" defaultValue="bad" error />,
      );
      const el = getByTestId('tf-error');
      expect(el).toHaveAttribute('aria-invalid', 'true');
    });
  });

  describe('snapshot', () => {
    it('should match the snapshot across all variants', () => {
      const { container } = render(
        <div>
          <TextField data-testid="tf-snap-rest" placeholder="rest" />
          <TextField data-testid="tf-snap-filled" defaultValue="filled" />
          <TextField data-testid="tf-snap-disabled" disabled placeholder="off" />
          <TextField data-testid="tf-snap-error" defaultValue="bad" error />
          <TextField
            data-testid="tf-snap-bare"
            variant="bare"
            defaultValue="bare"
          />
          <TextField
            data-testid="tf-snap-bare-disabled"
            variant="bare"
            disabled
          />
        </div>,
      );
      expect(container).toMatchSnapshot();
    });
  });
});
