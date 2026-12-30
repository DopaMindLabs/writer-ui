import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { TextSetting } from './TextSetting.js';

const meta = {
  title: 'Settings/TextSetting',
  component: TextSetting,
  parameters: { layout: 'padded' },
  args: {
    label: 'Space name',
    hint: 'Shown in the rail and the title bar.',
    ariaLabel: 'Space name',
    testId: 'space-name',
    value: '',
    onChange: () => undefined,
    onCommit: () => undefined,
    onReset: () => undefined,
  },
} satisfies Meta<typeof TextSetting>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => {
    const Demo = () => {
      const [value, setValue] = useState('Novel');
      return (
        <div className="w-[min(560px,100vw-2rem)] max-w-full">
          <TextSetting
            {...args}
            value={value}
            onChange={setValue}
            onCommit={() => undefined}
            onReset={() => {
              setValue('Novel');
            }}
          />
        </div>
      );
    };
    return <Demo />;
  },
};
