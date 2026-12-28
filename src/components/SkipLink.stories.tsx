import type { Meta, StoryObj } from '@storybook/react-vite';
import { SkipLink } from './SkipLink.js';
import { Eyebrow } from '@/elements/Eyebrow.js';

const meta = {
  title: 'Accessibility/SkipLink',
  component: SkipLink,
  args: { children: 'Skip to content' },
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof SkipLink>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <div className="p-6">
      <SkipLink {...args} />
      <Eyebrow>
        Press Tab to reveal the skip link.
      </Eyebrow>
      <main id="main-content" className="mt-4">
        Main content
      </main>
    </div>
  ),
};
