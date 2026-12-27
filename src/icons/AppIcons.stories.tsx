import type { Meta, StoryObj } from '@storybook/react-vite';
import { Eyebrow } from '@/components/Eyebrow.js';

const MARKS = [
  { file: 'monogram', name: 'LIpsum Writer' },
  { file: 'journal', name: 'LIpsum Notebook' },
  { file: 'pencil', name: 'LIpsum Paper' },
  { file: 'page', name: 'LIpsum PDF' },
] as const;

const SIZES = [128, 64, 48, 32] as const;

const meta = {
  title: 'Foundations/AppIcons',
  parameters: { layout: 'padded' },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Suite: Story = {
  render: () => (
    <div className="flex flex-wrap gap-8">
      {MARKS.map(({ file, name }) => (
        <figure key={file} className="flex flex-col gap-3">
          <img
            src={`icons/web/${file}-icon.svg`}
            alt=""
            className="size-32 border border-rule"
          />
          <Eyebrow asChild>
            <figcaption>{name}</figcaption>
          </Eyebrow>
        </figure>
      ))}
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className="flex flex-col gap-6">
      {MARKS.map(({ file, name }) => (
        <div key={file} className="flex items-end gap-6">
          {SIZES.map((size) => (
            <img
              key={size}
              src={`icons/web/${file}-icon.svg`}
              alt={`${name}, ${size} px`}
              width={size}
              height={size}
              className="border border-rule"
            />
          ))}
        </div>
      ))}
    </div>
  ),
};

/** The Android files, cropped to the circle a launcher may apply. */
export const AndroidMask: Story = {
  render: () => (
    <div className="flex flex-wrap gap-8">
      {MARKS.map(({ file, name }) => (
        <img
          key={file}
          src={`icons/web/${file}-icon-maskable.svg`}
          alt={name}
          className="size-32 rounded-full border border-rule"
        />
      ))}
    </div>
  ),
};

/** The single-colour files Android tints to match the wallpaper. */
export const OneColour: Story = {
  render: () => (
    <div className="flex flex-wrap gap-8">
      {MARKS.map(({ file, name }) => (
        <img
          key={file}
          src={`icons/web/${file}-icon-monochrome.svg`}
          alt={name}
          className="size-32 bg-white"
        />
      ))}
    </div>
  ),
};
