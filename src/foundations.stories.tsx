import type { Meta, StoryObj } from '@storybook/react-vite';
import { cn, TEXT_STYLES } from '@/utils/cn.js';

const meta = {
  title: 'Foundations/TextAndRules',
  parameters: { layout: 'padded' },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const textSamples: Partial<Record<(typeof TEXT_STYLES)[number], string>> = {
  caption: 'Saved 22:14',
  control: 'Move to section',
  field: 'On reading slowly',
  body: 'There were rules about this, and the bell-keeper knew them all.',
  'body-sm': 'Your other device is no longer connected.',
  'body-xs': 'Last edited yesterday.',
  description: 'A story in three parts.',
  prose: 'Mira walked the long way round the square.',
  lead: 'Mira did not yet know that this was the morning.',
  'note-sm': 'Nothing here yet.',
  note: 'Visible to everyone.',
  'note-lg': 'Themes, colours and how wide the page reads.',
  quote: 'It was already late.',
  'quote-lg': 'It was already late.',
  'card-title': 'The Long Quiet',
  heading: 'On the grammar of refusal',
  title: 'Restore this version?',
  'empty-title': 'No chapters yet',
  'simple-title': 'An introduction',
  'section-title': 'Appearance',
  'page-title': 'The Tollhouse',
  display: 'The bell-keeper.',
  code: 'voss1997',
};

/** Use one of these in place of a font and a size. */
export const TextStyles: Story = {
  render: () => (
    <dl className="grid grid-cols-[120px_1fr] items-baseline gap-y-4">
      {TEXT_STYLES.map((name) => (
        <div key={name} className="contents">
          <dt className="writer-caption">{name}</dt>
          <dd className={cn(`text-${name}`, 'text-ink')}>{textSamples[name] ?? name}</dd>
        </div>
      ))}
    </dl>
  ),
};

/** Serif for titles and reading, Geist for controls and captions, mono for code. */
export const Fonts: Story = {
  render: () => (
    <div className="grid gap-8">
      <div>
        <p className="writer-caption">Source Serif 4</p>
        <p className="mt-2 text-display text-ink">The bell-keeper.</p>
        <p className="mt-2 text-quote-lg text-ink-3">A morning the rules forgot.</p>
      </div>
      <div>
        <p className="writer-caption">Geist</p>
        <p className="mt-2 text-field text-ink">Continue reading</p>
        <p className="mt-1 writer-caption">Chapter 1 · Draft · 21 Dec 2026</p>
      </div>
      <div>
        <p className="writer-caption">Geist Mono</p>
        <p className="mt-2 font-mono text-control text-ink">chapter-01.md</p>
      </div>
    </div>
  ),
};

/** Adjust Weight in Controls. Source Serif 4 starts at 200. */
export const VariableWeights: StoryObj<{ weight: number }> = {
  args: { weight: 500 },
  argTypes: {
    weight: { name: 'Weight', control: { type: 'range', min: 100, max: 900, step: 10 } },
  },
  render: ({ weight }) => (
    <dl className="grid gap-6 text-ink">
      {[
        { name: 'Geist', family: 'font-sans', sample: 'Continue reading' },
        { name: 'Source Serif 4', family: 'font-serif', sample: 'The bell-keeper.', min: 200 },
        { name: 'Geist Mono', family: 'font-mono', sample: 'chapter-01.md' },
      ].map(({ name, family, sample, min = 100 }) => {
        const fontWeight = Math.max(min, weight);
        return (
          <div key={name}>
            <dt className="writer-caption">{name} · {fontWeight}</dt>
            <dd className={cn(family, 'mt-2 text-xl')} style={{ fontWeight }}>
              {sample} <span className="italic">{sample}</span>
            </dd>
          </div>
        );
      })}
    </dl>
  ),
};

/** Two rules, both 1 px. Corners are square. */
export const Rules: Story = {
  render: () => (
    <div className="grid w-[min(520px,100vw-2rem)] max-w-full gap-5">
      <div className="flex items-center gap-4">
        <span className="w-16 writer-caption">rule</span>
        <span className="h-px flex-1 bg-rule" />
      </div>
      <div className="flex items-center gap-4">
        <span className="w-16 writer-caption">rule-s</span>
        <span className="h-px flex-1 bg-rule-s" />
      </div>
      <div className="flex items-center gap-4">
        <span className="w-16 writer-caption">corner</span>
        <span className="size-20 border border-rule bg-paper" />
      </div>
    </div>
  ),
};
