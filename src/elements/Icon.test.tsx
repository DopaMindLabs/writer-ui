import { render } from '@testing-library/react';
import * as icons from '@/elements/icons/index.js';
import * as artwork from '@/elements/icons/catalogue.js';
import { Icon } from './Icon.js';
import { expectDecorativeIcon } from '@/elements/icons/expectIcon.fixture.js';

describe('Icon', () => {
  it.each(Object.entries(icons))('renders the supplied %s artwork', (_, Glyph) => {
    const { container } = render(<Icon icon={Glyph} />);
    expectDecorativeIcon(container, Glyph);
  });

  it.each([
    { symbol: icons.MessageSquarePlusIcon, drawing: artwork.MessageSquarePlus },
    { symbol: icons.SunMoonIcon, drawing: artwork.SunMoon },
    { symbol: icons.BookmarkIcon, drawing: artwork.Bookmark },
    { symbol: icons.SquareDashedIcon, drawing: artwork.SquareDashed },
    { symbol: icons.BrushIcon, drawing: artwork.Brush },
    { symbol: icons.EraserIcon, drawing: artwork.Eraser },
    { symbol: icons.MoveHorizontalIcon, drawing: artwork.MoveHorizontal },
    { symbol: icons.HighlighterIcon, drawing: artwork.Highlighter },
    { symbol: icons.PenLineIcon, drawing: artwork.PenLine },
    { symbol: icons.ALargeSmallIcon, drawing: artwork.ALargeSmall },
    { symbol: icons.RedoIcon, drawing: artwork.Redo2 },
    { symbol: icons.GripVerticalIcon, drawing: artwork.GripVertical },
    { symbol: icons.ListChecksIcon, drawing: artwork.ListChecks },
    { symbol: icons.TextCursorIcon, drawing: artwork.TextCursor },
    { symbol: icons.StrikethroughIcon, drawing: artwork.Strikethrough },
    { symbol: icons.StrokeSampleIcon, drawing: artwork.StrokeSample },
    { symbol: icons.CoffeeIcon, drawing: artwork.Coffee },
    { symbol: icons.BookIcon, drawing: artwork.Book },
    { symbol: icons.PanelBottomIcon, drawing: artwork.PanelBottom },
    { symbol: icons.UnderlineIcon, drawing: artwork.Underline },
    { symbol: icons.UndoIcon, drawing: artwork.Undo2 },
  ])('renders the catalogue artwork for $symbol.displayName', ({ symbol, drawing }) => {
    const { container } = render(<Icon icon={symbol} />);
    expectDecorativeIcon(container, drawing);
  });
});
