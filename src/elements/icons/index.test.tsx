import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { Brush, LetterB, RotateCcw, Settings, StrokeSample } from './catalogue.js';
import { expectDecorativeIcon } from './expectIcon.fixture.js';
import { Icon } from '@/elements/Icon.js';
import { IconButton } from '@/components/IconButton.js';
import { MenuItem } from '@/components/MenuItem.js';
import { BoldIcon, CloseIcon, GlobeIcon, RestoreIcon, SettingsIcon } from './index.js';
import { FormattingButton } from '@/components/FormattingButton.js';

it('draws the correct action icon without changing the accessible label', () => {
  render(<>
    <IconButton icon={RestoreIcon} label="Restore" />
    <MenuItem icon={SettingsIcon} label="Settings" />
    <FormattingButton icon={BoldIcon} ariaLabel="Bold" onPress={() => {}} />
  </>);
  expectDecorativeIcon(screen.getByRole('button', { name: 'Restore' }), RotateCcw);
  expectDecorativeIcon(screen.getByRole('button', { name: 'Settings' }), Settings);
  expectDecorativeIcon(screen.getByRole('button', { name: 'Bold' }), LetterB);
});

it('keeps named standalone icons accessible and supports positioning inside a drawing', () => {
  render(<>
    <Icon icon={GlobeIcon} aria-label="Web content" size="xs" />
    <svg><Icon icon={CloseIcon} x={5} y={7} size={10} /></svg>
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
  const stroke = screen.getByRole('button', { name: 'Stroke' });
  expectDecorativeIcon(stroke, icon);
  expect(stroke.querySelector('svg')).toHaveAttribute('stroke-width', '4');
  expectDecorativeIcon(screen.getByRole('button', { name: 'Pen width' }), icon);
});

it('updates the preview when the selected stroke width changes', () => {
  const ref = createRef<SVGSVGElement>();
  const { rerender } = render(<StrokeSample ref={ref} strokeWidth={2} />);
  expect(ref.current).toHaveAttribute('stroke-width', '2');
  rerender(<StrokeSample ref={ref} strokeWidth={6} />);
  expect(ref.current).toHaveAttribute('stroke-width', '6');
});
