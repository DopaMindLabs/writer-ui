import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { StepNavigation } from './StepNavigation.js';

const meta = {
  title: 'Navigation/StepNavigation',
  component: StepNavigation,
  args: {
    current: 2,
    total: 5,
    previousLabel: 'Previous',
    nextLabel: 'Next',
    positionLabel: '2 of 5',
    onPrevious: () => {},
    onNext: () => {},
    variant: 'arrows',
  },
} satisfies Meta<typeof StepNavigation>;

export default meta;
type Story = StoryObj<typeof meta>;

const Steps = ({ variant }: { variant: 'arrows' | 'text' }) => {
  const [current, setCurrent] = useState(1);
  return (
    <div className="w-72">
      <StepNavigation
        variant={variant}
        current={current}
        total={3}
        previousLabel="Previous"
        nextLabel="Next"
        positionLabel={`${String(current)} of 3`}
        onPrevious={() => { setCurrent(current - 1); }}
        onNext={() => { setCurrent(current + 1); }}
      />
    </div>
  );
};

export const Arrows: Story = { render: () => <Steps variant="arrows" /> };
export const Text: Story = { render: () => <Steps variant="text" /> };
