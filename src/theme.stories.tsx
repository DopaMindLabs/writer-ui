import { useState, type CSSProperties } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '@/components/Button.js';
import { Chip } from '@/components/Chip.js';
import { MenuItem } from '@/components/MenuItem.js';
import { PlaceholderChips, PlaceholderToggle } from '@/components/placeholders/index.js';
import { SwitchRow } from '@/components/SwitchRow.js';
import { TextField } from '@/components/TextField.js';

interface ThemeControls {
  controlSize: number;
  controlHeight: number;
  menuInset: number;
  fieldPadding: number;
  useAccent: boolean;
}

const ThemePreview = ({ controlSize, controlHeight, menuInset, fieldPadding, useAccent }: ThemeControls) => {
  const [showTitle, setShowTitle] = useState(true);
  const [title, setTitle] = useState('Chapter one');
  const theme: CSSProperties & Record<`--writer-${string}`, string | undefined> = {
    '--writer-text-control': `${controlSize}px`,
    '--writer-control-md': `${controlHeight}px`,
    '--writer-menu-padding-x': `${menuInset}px`,
    '--writer-field-padding-y': `${fieldPadding}px`,
    '--writer-action-bg': useAccent ? 'var(--info)' : undefined,
    '--writer-action-hover': useAccent ? 'var(--ink)' : undefined,
  };

  return (
    <div style={theme} className="grid w-72 gap-4">
      <label className="writer-caption">
        Document title
        <TextField value={title} onChange={event => setTitle(event.target.value)} />
      </label>
      <div className="writer-menu-panel">
        <MenuItem label="Show title" checked={showTitle} onClick={() => setShowTitle(!showTitle)} />
        <MenuItem label="Clear title" onClick={() => setTitle('')} />
      </div>
      <SwitchRow label="Include title" checked={showTitle} onChange={setShowTitle} />
      <div className="flex items-center justify-between">
        <Chip active={showTitle} onClick={() => setShowTitle(!showTitle)}>Title</Chip>
        <Button onClick={() => setTitle('Chapter one')}>Reset title</Button>
      </div>
      <div className="flex items-center justify-between border-t border-rule pt-3">
        <PlaceholderChips options={['Title']} active={showTitle ? 0 : -1} />
        <PlaceholderToggle on={showTitle} />
      </div>
    </div>
  );
};

const meta = {
  title: 'Foundations/Theming',
  component: ThemePreview,
  args: { controlSize: 15, controlHeight: 40, menuInset: 20, fieldPadding: 8, useAccent: true },
  argTypes: {
    controlSize: { control: { type: 'range', min: 12, max: 18 } },
    controlHeight: { control: { type: 'range', min: 28, max: 52 } },
    menuInset: { control: { type: 'range', min: 4, max: 28 } },
    fieldPadding: { control: { type: 'range', min: 2, max: 12 } },
  },
} satisfies Meta<typeof ThemePreview>;

export default meta;

/**
 * Adjust the controls, then switch themes in the toolbar. The last row previews the same selection.
 * To apply the size and spacing settings to a panel in your app, use the Sass mixin.
 *
 * ```scss
 * @use '@dopamindlabs/writer-ui/styles.scss' as ui;
 *
 * .editor {
 *   @include ui.controls((
 *     text-control: 15px,
 *     control-md: 40px,
 *     menu-padding-x: 20px,
 *     field-padding-y: 8px,
 *   ));
 * }
 * ```
 */
export const HostOverrides: StoryObj<typeof meta> = {};
