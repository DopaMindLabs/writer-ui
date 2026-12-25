import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { Brush, StrokeSample } from './index.js';
import { Icon, IconButton } from './icon.js';
import { MenuItem } from '../MenuItem.js';
import { FormattingButton } from '../FormattingButton.js';

it('chooses the artwork for named actions in buttons, menus and format controls', () => {
  render(<>
    <IconButton icon="restore" label="Restore" />
    <MenuItem icon="settings" label="Settings" />
    <FormattingButton icon="bold" ariaLabel="Bold" onPress={() => {}} />
  </>);
  for (const [label, glyph] of [['Restore', 'rotate-ccw'], ['Settings', 'settings'], ['Bold', 'bold']]) {
    const svg = screen.getByRole('button', { name: label }).querySelector('svg');
    expect(svg).toHaveClass('lucide-' + glyph);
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

it('forwards SVG attributes and the ref to the custom stroke preview', () => {
  const ref = createRef<SVGSVGElement>();
  render(<StrokeSample ref={ref} size={20} color="currentColor" strokeWidth={6} />);
  expect(ref.current).toHaveAttribute('width', '20');
  expect(ref.current).toHaveAttribute('height', '20');
  expect(ref.current).toHaveAttribute('stroke', 'currentColor');
  expect(ref.current).toHaveAttribute('stroke-width', '6');
  expect(ref.current?.querySelector('path')).toBeInTheDocument();
});
