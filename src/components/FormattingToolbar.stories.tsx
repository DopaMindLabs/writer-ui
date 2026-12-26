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
        [{ icon: 'h1', ariaLabel: 'Heading 1', active: heading, onPress: () => { setHeading(!heading); } }],
        [
          { icon: 'bold', ariaLabel: 'Bold', active: bold, onPress: () => { setBold(!bold); } },
          { icon: 'italic', ariaLabel: 'Italic', active: italic, onPress: () => { setItalic(!italic); } },
        ],
      ]}
    />
  );
};

export const Default: StoryObj = { render: () => <Toolbar /> };
