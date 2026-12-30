import type { Meta, StoryObj } from '@storybook/react-vite';
import { Eyebrow } from '@/elements/Eyebrow.js';
import { Button, type ButtonKind, type ButtonSize } from './Button.js';

const meta = {
  title: 'Forms/Button',
  component: Button,
  args: { children: 'Continue reading →' },
  argTypes: {
    kind: {
      control: 'inline-radio',
      options: ['primary', 'secondary', 'ghost', 'dangerous'],
    },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    disabled: { control: 'boolean' },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = { args: { kind: 'primary', children: 'Save changes' } };
export const Secondary: Story = { args: { kind: 'secondary', children: 'Preview' } };
export const Ghost: Story = { args: { kind: 'ghost', children: 'Continue reading →' } };
export const Dangerous: Story = { args: { kind: 'dangerous', children: 'Delete space…' } };

const kinds: ButtonKind[] = ['primary', 'secondary', 'ghost', 'dangerous'];
const sizes: ButtonSize[] = ['sm', 'md', 'lg'];

export const Matrix: Story = {
  render: () => (
    <table className="border-separate border-spacing-1 sm:border-spacing-4">
      <thead>
        <tr>
          <th />
          {sizes.map((size) => (
            <Eyebrow key={size} asChild>
              <th scope="col">{size}</th>
            </Eyebrow>
          ))}
        </tr>
      </thead>
      <tbody>
        {kinds.map((kind) => (
          <tr key={kind}>
            <Eyebrow asChild>
              <th scope="row" className="text-start">{kind}</th>
            </Eyebrow>
            {sizes.map((size) => (
              <td key={size}>
                <Button kind={kind} size={size}>
                  Follow
                </Button>
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  ),
};

export const Disabled: Story = {
  args: { kind: 'primary', disabled: true, children: 'Publish' },
};
