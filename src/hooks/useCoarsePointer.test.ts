import { renderHook } from '@testing-library/react';
import { useCoarsePointer } from './useCoarsePointer.js';

afterEach(() => { vi.unstubAllGlobals(); });

const setPointer = (coarse: boolean) => {
  vi.stubGlobal('matchMedia', (query: string) => ({
    matches: coarse && query.includes('pointer: coarse'),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  }));
};

describe('useCoarsePointer', () => {
  it('is true for a coarse pointer', () => {
    setPointer(true);
    const { result } = renderHook(() => useCoarsePointer());
    expect(result.current).toBe(true);
  });

  it('is false for a fine pointer', () => {
    setPointer(false);
    const { result } = renderHook(() => useCoarsePointer());
    expect(result.current).toBe(false);
  });
});
