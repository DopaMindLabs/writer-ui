import { render } from '@testing-library/react';
import { expect } from 'vitest';
import type { LucideIcon } from './catalogue.js';

/** Compare the drawing and leave size, colour and stroke width to the control. */
export const expectDecorativeIcon = (root: HTMLElement, Glyph: LucideIcon) => {
  const icons = root.querySelectorAll('svg');
  expect(icons).toHaveLength(1);
  const [actual] = icons;
  const reference = document.createElement('div');
  render(<Glyph />, { container: reference });
  const expected = reference.querySelector('svg');
  expect(actual).toHaveAttribute('aria-hidden', 'true');
  expect(actual).not.toBeEmptyDOMElement();
  expect(actual.getAttribute('viewBox')).toBe(expected?.getAttribute('viewBox'));
  expect(actual.innerHTML).toBe(expected?.innerHTML);
};
