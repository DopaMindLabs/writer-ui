import { render } from '@testing-library/react';
import {
  ALargeSmall, Book, Bookmark, Brush, ChevronLeft, Coffee, GripVertical, ListChecks,
  MessageSquarePlus, MoveHorizontal, PanelBottom, PenLine, SquareDashed, Strikethrough,
  StrokeSample, SunMoon, TextCursor,
} from './index.js';
import { Icon } from './icon.js';
import { expectDecorativeIcon } from './expectIcon.fixture.js';

describe('Icon', () => {
  it('renders the supplied component as a decorative icon', () => {
    const { container } = render(<Icon icon={ChevronLeft} />);
    expectDecorativeIcon(container, ChevronLeft);
  });

  it.each([
    ['addNote', MessageSquarePlus],
    ['appearance', SunMoon],
    ['bookmark', Bookmark],
    ['boxSelect', SquareDashed],
    ['brush', Brush],
    ['fitWidth', MoveHorizontal],
    ['pen', PenLine],
    ['readingLook', ALargeSmall],
    ['reorder', GripVertical],
    ['selectAll', ListChecks],
    ['selectText', TextCursor],
    ['strikethrough', Strikethrough],
    ['strokeWidth', StrokeSample],
    ['takeBreak', Coffee],
    ['toRead', Book],
    ['toolbar', PanelBottom],
  ] as const)('renders the catalogue artwork for %s', (action, Glyph) => {
    const { container } = render(<Icon icon={action} />);
    expectDecorativeIcon(container, Glyph);
  });
});
