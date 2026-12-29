import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { exampleEncoder } from './QrCode.fixture.js';
import { QrCode } from './QrCode.js';

const PAYLOAD = 'W1:ICEiIyQlJicoKSorLC0uLw:1/1:eJwrSS0uUS9KLAA';

describe('QrCode', () => {
  it('renders an image with the accessible name it was given', () => {
    render(<QrCode encode={exampleEncoder} value={PAYLOAD} label="Pairing offer code" unencodableLabel="Too large to show" />);
    expect(screen.getByRole('img', { name: 'Pairing offer code' })).toBeInTheDocument();
  });

  it('renders a bigger symbol for a longer payload', () => {
    const short = render(<QrCode encode={exampleEncoder} value="hello" label="Code" unencodableLabel="Too large to show" />);
    const long = render(<QrCode encode={exampleEncoder} value={'a'.repeat(1200)} label="Code" unencodableLabel="Too large to show" />);
    const edge = (result: ReturnType<typeof render>): number =>
      Number(result.container.querySelector('svg')?.getAttribute('viewBox')?.split(' ')[2]);
    expect(edge(long)).toBeGreaterThan(edge(short));
  });

  it('is deterministic — the same payload renders the same symbol', () => {
    const first = render(<QrCode encode={exampleEncoder} value={PAYLOAD} label="Code" unencodableLabel="Too large to show" />);
    const second = render(<QrCode encode={exampleEncoder} value={PAYLOAD} label="Code" unencodableLabel="Too large to show" />);
    const path = (result: ReturnType<typeof render>): string | null | undefined =>
      result.container.querySelector('path')?.getAttribute('d');
    expect(path(first)).toBe(path(second));
  });

  it('reports an unencodable payload instead of rendering a broken symbol', () => {
    // A payload past the symbol ceiling cannot be shown; saying so beats
    // rendering something a scanner will silently fail on.
    render(<QrCode encode={exampleEncoder} value={'a'.repeat(5000)} label="Code" unencodableLabel="Too large to show" />);
    expect(screen.getByRole('status')).toHaveTextContent('Too large to show');
    expect(screen.queryByRole('img')).not.toBeInTheDocument();
  });

  it('reports an empty payload the same way', () => {
    render(<QrCode encode={exampleEncoder} value="" label="Code" unencodableLabel="Too large to show" />);
    expect(screen.getByRole('status')).toHaveTextContent('Too large to show');
  });
});

it('uses the supplied encoder and responds to a change in correction level', () => {
  const encode = vi.fn(exampleEncoder);
  const { rerender } = render(<QrCode encode={encode} value="one" label="Code" unencodableLabel="Too large to show" />);
  expect(encode).toHaveBeenLastCalledWith('one', { ecc: 'L' });
  rerender(<QrCode encode={encode} value="one" label="Code" unencodableLabel="Too large to show" ecc="H" />);
  expect(encode).toHaveBeenLastCalledWith('one', { ecc: 'H' });
});
