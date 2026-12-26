import { render } from '@testing-library/react';
import {
  PlaceholderSlider,
  PlaceholderSwatchRow,
  PlaceholderToggle,
  PlaceholderChips,
  PlaceholderInput,
  PlaceholderAccentDots,
  PlaceholderThemeCards,
} from './PlaceholderPrimitives';

const themeCards = [
  { theme: 'Linen', name: 'Linen', note: 'default' },
  { theme: 'Studio', name: 'Studio', note: 'neutral' },
  { theme: 'Midnight', name: 'Midnight', note: 'dark' },
] as const;

describe('PlaceholderPrimitives', () => {
  it('renders PlaceholderSlider with optional v label when supplied', () => {
    const { container, rerender } = render(<PlaceholderSlider a="S" b="L" />);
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

  describe('snapshot', () => {
    it('should match the snapshot across every placeholder primitive', () => {
      const { container } = render(
        <div>
          <PlaceholderToggle />
          <PlaceholderToggle on />
          <PlaceholderChips options={['A', 'B', 'C']} active={1} />
          <PlaceholderSlider pct={40} a="S" b="L" v="40%" />
          <PlaceholderInput value="hello" />
          <PlaceholderInput value="HELLO" mono />
          <PlaceholderAccentDots />
          <PlaceholderThemeCards cards={themeCards} activeLabel="On" />
          <PlaceholderSwatchRow
            name="Bone"
            color="#fafaf6"
            rename="rename"
            tune="tune"
          />
        </div>,
      );
      expect(container).toMatchSnapshot();
    });
  });
});
