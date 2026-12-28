import { render } from '@testing-library/react';
import { TextArea } from './TextArea.js';

describe('TextArea', () => {
  describe('rendering', () => {
    it('should render with the given placeholder', () => {
      const { getByTestId } = render(
        <TextArea data-testid="ta-rest" placeholder="leave a note…" />,
      );
      expect(getByTestId('ta-rest')).toHaveAttribute(
        'placeholder',
        'leave a note…',
      );
    });

    it('should render with a default value', () => {
      const { getByTestId } = render(
        <TextArea data-testid="ta-filled" defaultValue="first line" />,
      );
      expect(getByTestId('ta-filled')).toHaveValue('first line');
    });

    it('should default to 4 rows', () => {
      const { getByTestId } = render(<TextArea data-testid="ta-rows" />);
      expect((getByTestId('ta-rows') as HTMLTextAreaElement).rows).toBe(4);
    });

    it('should honour an explicit rows prop', () => {
      const { getByTestId } = render(
        <TextArea data-testid="ta-rows-8" rows={8} />,
      );
      expect((getByTestId('ta-rows-8') as HTMLTextAreaElement).rows).toBe(8);
    });
  });

  describe('variants', () => {
    it('disables the field when disabled', () => {
      const { getByTestId } = render(
        <TextArea data-testid="ta-disabled" disabled />,
      );
      const el = getByTestId('ta-disabled');
      expect(el).toBeDisabled();
    });

    it('announces an invalid value when there is an error', () => {
      const { getByTestId } = render(
        <TextArea data-testid="ta-error" defaultValue="bad" error />,
      );
      const el = getByTestId('ta-error');
      expect(el).toHaveAttribute('aria-invalid', 'true');
    });
  });

  describe('snapshot', () => {
    it('should match the snapshot across all variants', () => {
      const { container } = render(
        <div>
          <TextArea data-testid="ta-snap-rest" placeholder="rest" />
          <TextArea data-testid="ta-snap-filled" defaultValue="filled" />
          <TextArea data-testid="ta-snap-disabled" disabled />
          <TextArea data-testid="ta-snap-error" defaultValue="bad" error />
          <TextArea data-testid="ta-snap-bare" variant="bare" defaultValue="bare" />
        </div>,
      );
      expect(container).toMatchSnapshot();
    });
  });
});
