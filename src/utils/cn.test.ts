import { cn, TEXT_STYLES } from './cn.js';

describe('cn', () => {
  it('joins multiple class names', () => {
    expect(cn('a', 'b', 'c')).toBe('a b c');
  });

  it('filters falsy values', () => {
    expect(cn('a', false, null, undefined, '', 'b')).toBe('a b');
  });

  it('dedupes Tailwind conflicts (last wins)', () => {
    expect(cn('p-2', 'p-4')).toBe('p-4');
    expect(cn('text-red-500', 'text-blue-500')).toBe('text-blue-500');
  });

  it('handles conditional objects and arrays', () => {
    expect(cn(['a', 'b'], { c: true, d: false }, 'e')).toBe('a b c e');
  });

  it('returns empty string for no input', () => {
    expect(cn()).toBe('');
  });

  it('keeps a text style beside a colour or a size, and swaps it for another style', () => {
    expect(cn('text-caption', 'text-ink')).toBe('text-caption text-ink');
    expect(cn('text-note', 'text-sm')).toBe('text-note text-sm');
    expect(cn('text-field leading-tight', 'text-body')).toBe('text-body');
    expect(cn('text-note', 'text-title')).toBe('text-title');
  });

  it.each(TEXT_STYLES)('keeps text-%s when changing its colour', style => {
    const className = `text-${style}`;
    expect(cn('text-ink-3', className, 'text-ink')).toBe(`${className} text-ink`);
  });
});
