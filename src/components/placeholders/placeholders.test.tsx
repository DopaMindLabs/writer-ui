import { render } from '@testing-library/react';
import {
  PlaceholderSlider,
  PlaceholderSwatchRow,
  PlaceholderToggle,
  PlaceholderChips,
  PlaceholderInput,
  PlaceholderAccentDots,
  PlaceholderThemeCards,
} from './index.js';

const themeCards = [
  { theme: 'Linen', name: 'Linen', note: 'default' },
  { theme: 'Studio', name: 'Studio', note: 'neutral' },
  { theme: 'Midnight', name: 'Midnight', note: 'dark' },
] as const;

describe('placeholders', () => {
  it('renders PlaceholderSlider with its optional value label', () => {
    const { container, rerender } = render(<PlaceholderSlider startLabel="S" endLabel="L" />);
    expect(container.textContent).toContain('S');
    expect(container.textContent).toContain('L');
    rerender(<PlaceholderSlider percentage={25} startLabel="A" endLabel="Z" valueLabel="42%" />);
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
          <PlaceholderSlider percentage={40} startLabel="S" endLabel="L" valueLabel="40%" />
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
