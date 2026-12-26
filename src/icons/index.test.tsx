import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { Brush, StrokeSample } from './index.js';
import { Icon } from './icon.js';
import { IconButton } from '../components/IconButton.js';
import { MenuItem } from '../components/MenuItem.js';
import { FormattingButton } from '../components/FormattingButton.js';

it('keeps named action icons out of the accessible labels for controls', () => {
  render(<>
    <IconButton icon="restore" label="Restore" />
    <MenuItem icon="settings" label="Settings" />
    <FormattingButton icon="bold" ariaLabel="Bold" onPress={() => {}} />
  </>);
  for (const label of ['Restore', 'Settings', 'Bold']) {
    const svg = screen.getByRole('button', { name: label }).querySelector('svg');
    expect(svg).toHaveAttribute('aria-hidden', 'true');
  }
});

it('keeps named standalone icons accessible and supports positioning inside a drawing', () => {
  render(<>
    <Icon icon="web" aria-label="Web content" size="xs" />
    <svg><Icon icon="remove" x={5} y={7} size={10} /></svg>
  </>);
  expect(screen.getByLabelText('Web content')).not.toHaveAttribute('aria-hidden', 'true');
  const remove = document.querySelector('svg svg');
  expect(remove).toHaveAttribute('x', '5');
  expect(remove).toHaveAttribute('y', '7');
  expect(remove).toHaveAttribute('width', '10');
  expect(remove).toHaveAttribute('height', '10');
});

it.each([Brush, StrokeSample])('accepts $displayName in toolbar buttons and menus', (icon) => {
  render(<>
    <IconButton icon={icon} label="Stroke" strokeWidth={4} />
    <MenuItem icon={icon} label="Pen width" />
  </>);
  const stroke = screen.getByRole('button', { name: 'Stroke' }).querySelector('svg');
  expect(stroke).toHaveAttribute('stroke-width', '4');
  expect(stroke).toHaveAttribute('aria-hidden', 'true');
  const menu = screen.getByRole('button', { name: 'Pen width' });
  expect(menu.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
});

it('updates the preview when the selected stroke width changes', () => {
  const ref = createRef<SVGSVGElement>();
  const { rerender } = render(<StrokeSample ref={ref} strokeWidth={2} />);
  expect(ref.current).toHaveAttribute('stroke-width', '2');
  rerender(<StrokeSample ref={ref} strokeWidth={6} />);
  expect(ref.current).toHaveAttribute('stroke-width', '6');
});
