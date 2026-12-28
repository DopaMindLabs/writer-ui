import type { Meta, StoryObj } from '@storybook/react-vite';
import { BrainIcon, EllipsisIcon, PencilIcon, QuoteIcon } from '@/elements/icons/index.js';
import { MobileTabBar } from './MobileTabBar.js';

const meta = {
  title: 'Navigation/MobileTabBar',
  component: MobileTabBar,
  // Shown on phones only, so the docs page would be blank.
  tags: ['!autodocs'],
  globals: { viewport: { value: 'mobile1', isRotated: false } },
  parameters: { layout: 'fullscreen' },
  args: {
    label: 'Main',
    items: [
      { key: 'write', label: 'Write', icon: PencilIcon, active: true },
      { key: 'brain', label: 'Brain', icon: BrainIcon, active: false },
      { key: 'cites', label: 'Cites', icon: QuoteIcon, active: false },
      { key: 'more', label: 'More', icon: EllipsisIcon, active: false },
    ],
  },
  decorators: [
    (Story) => (
      <div className="flex h-dvh flex-col">
        <div className="flex-1" />
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof MobileTabBar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Write: Story = {};
export const Brain: Story = {
  args: { items: meta.args.items.map((item) => ({ ...item, active: item.key === 'brain' })) },
};
