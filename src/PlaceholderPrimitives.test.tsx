import { render } from '@testing-library/react';
import {
  PlaceholderSlider,
  PlaceholderSwatchRow,
} from './PlaceholderPrimitives';

describe('PlaceholderPrimitives', () => {
  it('renders PlaceholderSlider with optional v label when supplied', () => {
    const { container, rerender } = render(<PlaceholderSlider />);
    expect(container.textContent).toContain('S');
    expect(container.textContent).toContain('L');
    rerender(<PlaceholderSlider pct={25} a="A" b="Z" v="42%" />);
    expect(container.textContent).toContain('42%');
    expect(container.textContent).toContain('A');
    expect(container.textContent).toContain('Z');
  });

  it('renders PlaceholderSwatchRow with uppercase hex colour', () => {
    const { getByText } = render(
      <PlaceholderSwatchRow
        name="Bone"
        color="#fafaf6"
        rename="rename"
        tune="tune"
      />,
    );
    expect(getByText('Bone')).toBeInTheDocument();
    expect(getByText('#FAFAF6')).toBeInTheDocument();
    expect(getByText('rename')).toBeInTheDocument();
    expect(getByText('tune')).toBeInTheDocument();
  });
});
