import { render } from '@testing-library/react';
import * as icons from './index.js';
import { Icon } from './Icon.js';
import { expectDecorativeIcon } from './expectIcon.fixture.js';

const glyphs = Object.entries(icons).filter(
  (entry): entry is [string, icons.LucideIcon] => entry[1] !== icons.createLucideIcon,
);

describe('Icon', () => {
  it.each(glyphs)('renders the supplied %s artwork', (_, Glyph) => {
    const { container } = render(<Icon icon={Glyph} />);
    expectDecorativeIcon(container, Glyph);
  });

  it.each([
    ['addNote', icons.MessageSquarePlus],
    ['appearance', icons.SunMoon],
    ['bookmark', icons.Bookmark],
    ['boxSelect', icons.SquareDashed],
    ['brush', icons.Brush],
    ['erase', icons.Eraser],
    ['fitWidth', icons.MoveHorizontal],
    ['highlight', icons.Highlighter],
    ['pen', icons.PenLine],
    ['readingLook', icons.ALargeSmall],
    ['redo', icons.Redo2],
    ['reorder', icons.GripVertical],
    ['selectAll', icons.ListChecks],
    ['selectText', icons.TextCursor],
    ['strikethrough', icons.Strikethrough],
    ['strokeWidth', icons.StrokeSample],
    ['takeBreak', icons.Coffee],
    ['toRead', icons.Book],
    ['toolbar', icons.PanelBottom],
    ['underline', icons.Underline],
    ['undo', icons.Undo2],
  ] as const)('renders the catalogue artwork for %s', (action, Glyph) => {
    const { container } = render(<Icon icon={action} />);
    expectDecorativeIcon(container, Glyph);
  });
});
