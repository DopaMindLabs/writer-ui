import { renderHook, act } from '@testing-library/react';
import { useMediaQuery } from './useMediaQuery.js';

afterEach(() => { vi.unstubAllGlobals(); });

type Listener = (event: { matches: boolean }) => void;

const installMatchMedia = (initialMatches: boolean) => {
  const listeners = new Set<Listener>();
  let matches = initialMatches;
  vi.stubGlobal('matchMedia', () => ({
    get matches() { return matches; },
    addEventListener: (_: string, callback: Listener) => listeners.add(callback),
    removeEventListener: (_: string, callback: Listener) => listeners.delete(callback),
  }));
  return {
    fire: (next: boolean) => {
      matches = next;
      listeners.forEach((callback) => { callback({ matches: next }); });
    },
    listeners,
  };
};

describe('useMediaQuery', () => {
  it('returns the initial match state', () => {
    installMatchMedia(true);
    const { result } = renderHook(() => useMediaQuery('(orientation: portrait)'));
    expect(result.current).toBe(true);
  });

  it('updates when the media query starts or stops matching', () => {
    const mql = installMatchMedia(false);
    const { result } = renderHook(() => useMediaQuery('(orientation: portrait)'));
    expect(result.current).toBe(false);
    act(() => {
      mql.fire(true);
    });
    expect(result.current).toBe(true);
    act(() => {
      mql.fire(false);
    });
    expect(result.current).toBe(false);
  });

  it('unsubscribes on unmount', () => {
    const mql = installMatchMedia(false);
    const { unmount } = renderHook(() => useMediaQuery('(orientation: portrait)'));
    expect(mql.listeners.size).toBe(1);
    unmount();
    expect(mql.listeners.size).toBe(0);
  });
});
