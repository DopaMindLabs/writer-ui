import type { Meta, StoryObj } from '@storybook/react-vite';
import { cn, TEXT_STYLES } from '@/lib/cn.js';

const meta = {
  title: 'Foundations/TextAndRules',
  parameters: { layout: 'padded' },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const SAMPLE = {
  caption: 'Saved 22:14',
  control: 'Move to section',
  field: 'On reading slowly',
  body: 'There were rules about this, and the bell-keeper knew them all.',
  'body-sm': 'Your other device is no longer connected.',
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
  'section-title': 'Appearance',
  'page-title': 'The Tollhouse',
  display: 'The bell-keeper.',
  code: 'voss1997',
} satisfies Record<(typeof TEXT_STYLES)[number], string>;

const STYLE_CLASS = {
  caption: 'text-caption',
  control: 'text-control',
  field: 'text-field',
  body: 'text-body',
  'body-sm': 'text-body-sm',
  prose: 'text-prose',
  lead: 'text-lead',
  'note-sm': 'text-note-sm',
  note: 'text-note',
  'note-lg': 'text-note-lg',
  quote: 'text-quote',
  'quote-lg': 'text-quote-lg',
  'card-title': 'text-card-title',
  heading: 'text-heading',
  title: 'text-title',
  'section-title': 'text-section-title',
  'page-title': 'text-page-title',
  display: 'text-display',
  code: 'text-code',
} satisfies Record<(typeof TEXT_STYLES)[number], string>;

/** Every named text style. Use one of these in place of a font and a size. */
export const TextStyles: Story = {
  render: () => (
    <dl className="grid grid-cols-[120px_1fr] items-baseline gap-y-4">
      {TEXT_STYLES.map((name) => (
        <div key={name} className="contents">
          <dt className="text-caption text-ink-3">{name}</dt>
          <dd className={cn(STYLE_CLASS[name], 'text-ink')}>{SAMPLE[name]}</dd>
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
        <p className="text-caption text-ink-3">Source Serif 4</p>
        <p className="mt-2 text-display text-ink">The bell-keeper.</p>
        <p className="mt-2 text-quote-lg text-ink-3">A morning the rules forgot.</p>
      </div>
      <div>
        <p className="text-caption text-ink-3">Geist</p>
        <p className="mt-2 text-field text-ink">Continue reading</p>
        <p className="mt-1 text-caption text-ink-3">Chapter 1 · Draft · 21 Dec 2026</p>
      </div>
      <div>
        <p className="text-caption text-ink-3">Geist Mono</p>
        <p className="mt-2 font-mono text-control text-ink">chapter-01.md</p>
      </div>
    </div>
  ),
};

/** Two rules, both 1 px. Corners are square. */
export const Rules: Story = {
  render: () => (
    <div className="grid w-[520px] max-w-full gap-5">
      <div className="flex items-center gap-4">
        <span className="w-16 text-caption text-ink-3">rule</span>
        <span className="h-px flex-1 bg-rule" />
      </div>
      <div className="flex items-center gap-4">
        <span className="w-16 text-caption text-ink-3">rule-s</span>
        <span className="h-px flex-1 bg-rule-s" />
      </div>
      <div className="flex items-center gap-4">
        <span className="w-16 text-caption text-ink-3">corner</span>
        <span className="size-20 border border-rule bg-paper" />
      </div>
    </div>
  ),
};
