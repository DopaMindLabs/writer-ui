import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { BoldIcon, Heading1Icon, ItalicIcon } from '@/elements/icons/index.js';
import { FormattingToolbar } from './FormattingToolbar.js';

const meta = {
  title: 'Editing/FormattingToolbar',
  component: FormattingToolbar,
  parameters: { layout: 'centered' },
} satisfies Meta<typeof FormattingToolbar>;
export default meta;

const Toolbar = () => {
  const [bold, setBold] = useState(false);
  const [italic, setItalic] = useState(false);
  const [heading, setHeading] = useState(false);
  return (
    <FormattingToolbar
      label="Formatting"
      groups={[
        [{ icon: Heading1Icon, ariaLabel: 'Heading 1', active: heading, onPress: () => { setHeading(!heading); } }],
        [
          { icon: BoldIcon, ariaLabel: 'Bold', active: bold, onPress: () => { setBold(!bold); } },
          { icon: ItalicIcon, ariaLabel: 'Italic', active: italic, onPress: () => { setItalic(!italic); } },
        ],
      ]}
    />
  );
};

export const Default: StoryObj = { render: () => <Toolbar /> };
