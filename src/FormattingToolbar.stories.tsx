import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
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
        [{ label: 'H1', ariaLabel: 'Heading', active: heading, onPress: () => { setHeading(!heading); } }],
        [
          { label: 'B', ariaLabel: 'Bold', active: bold, onPress: () => { setBold(!bold); } },
          { label: 'I', ariaLabel: 'Italic', active: italic, onPress: () => { setItalic(!italic); } },
        ],
      ]}
    />
  );
};

export const Default: StoryObj = { render: () => <Toolbar /> };
