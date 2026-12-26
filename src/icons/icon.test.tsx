import { render } from '@testing-library/react';
import { ChevronLeft } from './index.js';
import { Icon } from './icon.js';

describe('Icon', () => {
  it('keeps a decorative icon out of the accessibility tree', () => {
    const { container } = render(<Icon icon={ChevronLeft} />);
    const svg = container.querySelector('svg');
    expect(svg).not.toBeNull();
    expect(svg!.getAttribute('aria-hidden')).toBe('true');
  });
});
