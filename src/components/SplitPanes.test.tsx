import { fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { SplitPanes } from './SplitPanes.js';

const mount = (stacked = false) => {
  vi.stubGlobal('matchMedia', () => ({
    matches: stacked, addEventListener: vi.fn(), removeEventListener: vi.fn(),
  }));
  const onChange = vi.fn();
  const view = render(
    <SplitPanes
      value={40}
      onChange={onChange}
      dividerLabel="Resize panes"
      leftHeader="Draft"
      rightHeader="Notes"
      leftContent="One"
      rightContent="Two"
    />,
  );
  return { ...view, onChange, divider: screen.getByRole('separator', { name: 'Resize panes' }) };
};

afterEach(() => { vi.unstubAllGlobals(); });

it('keeps keyboard resizing bounded and allows returning to an even split', () => {
  const { divider, onChange } = mount();
  expect(divider).toHaveAttribute('aria-valuenow', '40');
  for (const [key, expected] of [['ArrowLeft', 38], ['ArrowRight', 40], ['Home', 25], ['End', 75], ['Enter', 50]] as const) {
    fireEvent.keyDown(divider, { key });
    expect(onChange).toHaveBeenLastCalledWith(expected);
    expect(divider).toHaveAttribute('aria-valuenow', String(expected));
  }
});

it('keeps portrait resizing separate from the saved landscape position', () => {
  const { divider, onChange } = mount(true);
  expect(divider).toHaveAttribute('aria-orientation', 'horizontal');
  fireEvent.keyDown(divider, { key: 'ArrowDown', shiftKey: true });
  expect(divider).toHaveAttribute('aria-valuenow', '60');
  expect(onChange).not.toHaveBeenCalled();
});

it('releases the document cursor and selection if unmounted during a drag', () => {
  const { divider, unmount } = mount();
  const { cursor, userSelect } = document.body.style;
  fireEvent.pointerDown(divider, { pointerId: 1 });
  expect(document.body.style.cursor).toBe('col-resize');
  unmount();
  expect(document.body.style.cursor).toBe(cursor);
  expect(document.body.style.userSelect).toBe(userSelect);
});

it('ignores a secondary button press on the divider', () => {
  const { divider, onChange } = mount();
  fireEvent.pointerDown(divider, { button: 2, pointerId: 1 });
  fireEvent.pointerUp(divider, { button: 2, pointerId: 1 });
  expect(onChange).not.toHaveBeenCalled();
});

it('cancels a drag without saving a partial resize', () => {
  const { divider, onChange } = mount();
  fireEvent.pointerDown(divider, { pointerId: 1 });
  fireEvent.pointerCancel(divider, { pointerId: 1 });
  expect(onChange).not.toHaveBeenCalled();
  expect(divider).toHaveAttribute('aria-valuenow', '40');
});

it('measures a drag across both panes and ignores movements from another pointer', () => {
  const { divider, onChange } = mount();
  vi.spyOn(screen.getByText('One').parentElement!, 'getBoundingClientRect').mockReturnValue(new DOMRect(0, 0, 160, 300));
  vi.spyOn(screen.getByText('Two').parentElement!, 'getBoundingClientRect').mockReturnValue(new DOMRect(164, 0, 240, 300));
  fireEvent.pointerDown(divider, { pointerId: 1 });
  fireEvent.pointerMove(divider, { pointerId: 1, clientX: 240 });
  fireEvent.pointerMove(divider, { pointerId: 2, clientX: 80 });
  fireEvent.pointerUp(divider, { pointerId: 1 });
  expect(onChange).toHaveBeenCalledExactlyOnceWith(60);
});

it('grows the first pane with ArrowLeft in a right-to-left layout', () => {
  const { divider, onChange } = mount();
  divider.dir = 'rtl';
  fireEvent.keyDown(divider, { key: 'ArrowLeft' });
  expect(onChange).toHaveBeenCalledExactlyOnceWith(42);
});
