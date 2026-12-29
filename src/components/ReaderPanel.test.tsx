import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { ReaderPanel } from './ReaderPanel.js';
import { InfoIcon, PilcrowIcon } from '@/elements/icons/index.js';
import { ReaderRail } from './ReaderRail.js';

describe('ReaderPanel', () => {
  it('renders the title, count and body', () => {
    render(
      <ReaderPanel testId="pdf-reader-panel" title="Highlights & notes" count={3}>
        <p>body</p>
      </ReaderPanel>,
    );
    const panel = screen.getByTestId('pdf-reader-panel');
    expect(panel).toHaveAttribute('aria-label', 'Highlights & notes');
    expect(panel).toHaveTextContent('Highlights & notes');
    expect(panel).toHaveTextContent('3');
    expect(screen.getByText('body')).toBeInTheDocument();
  });

  it('omits the count when it is not supplied', () => {
    render(
      <ReaderPanel testId="pdf-reader-panel" title="Document info">
        <p>rows</p>
      </ReaderPanel>,
    );
    expect(screen.getByTestId('pdf-reader-panel')).toHaveTextContent('Document info');
    expect(screen.queryByText('0')).not.toBeInTheDocument();
  });

  it('renders a footer slot when given', () => {
    render(
      <ReaderPanel testId="pdf-reader-panel" title="Highlights & notes" footerSlot={<button>add</button>}>
        <p>body</p>
      </ReaderPanel>,
    );
    expect(screen.getByRole('button', { name: 'add' })).toBeInTheDocument();
  });
});

it('routes panel selection, reports counts and closes an open panel on a second click', () => {
  const change = vi.fn();
  const items = [{ id: 'highlights', icon: PilcrowIcon, label: 'Notes', count: 2 }, { id: 'info', icon: InfoIcon, label: 'Info' }] as const;
  const rail = (active: 'highlights' | 'info' | null) => (
    <ReaderRail items={items} active={active} onChange={change} overlay={<div>Page marks</div>} />
  );
  const { rerender } = render(rail(null));
  expect(screen.getByText('Page marks')).toBeVisible();
  fireEvent.click(screen.getByRole('button', { name: 'Notes 2', pressed: false }));
  expect(change).toHaveBeenLastCalledWith('highlights');
  rerender(rail('highlights'));
  expect(screen.queryByText('Page marks')).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Notes 2', pressed: true }));
  expect(change).toHaveBeenLastCalledWith(null);
  fireEvent.click(screen.getByRole('button', { name: 'Info' }));
  expect(change).toHaveBeenLastCalledWith('info');
});
