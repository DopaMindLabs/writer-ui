import { fireEvent, render, screen } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import { PageControls } from './PageControls.js';
import { StepNavigation } from './StepNavigation.js';
import { ZoomControls } from './ZoomControls.js';
import { Pagination } from './Pagination.js';

const labels = { previousLabel: 'Previous', nextLabel: 'Next', positionLabel: 'Page 1 of 3' };

it.each(['floating', 'footer'] as const)('keeps %s controls on the available pages', (placement) => {
  const actions = { onPrevious: vi.fn(), onNext: vi.fn() };
  render(<PageControls placement={placement} page={1} total={3} {...labels} {...actions} />);
  expect(screen.getByRole('button', { name: 'Previous' })).toBeDisabled();
  expect(screen.getByLabelText('Page 1 of 3')).toHaveTextContent('1 / 3');
  fireEvent.click(screen.getByRole('button', { name: 'Next' }));
  expect(actions.onNext).toHaveBeenCalledOnce();
});

it.each(['arrows', 'text'] as const)('uses the supplied position and labels with %s', (variant) => {
  const actions = { onPrevious: vi.fn(), onNext: vi.fn() };
  render(<StepNavigation current={1} total={3} variant={variant} {...labels} {...actions} />);
  expect(screen.getByRole('button', { name: 'Previous' })).toBeDisabled();
  expect(screen.getByText('Page 1 of 3')).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Next' }));
  expect(actions.onNext).toHaveBeenCalledOnce();
});

it('counts from one when displaying a zero-based list page', () => {
  const onSetPage = vi.fn();
  render(<Pagination currentPage={2} totalPages={3} onSetPage={onSetPage} {...labels} />);
  expect(screen.getByText('3/3')).toBeVisible();
  expect(screen.getByRole('button', { name: 'Next' })).toBeDisabled();
  fireEvent.click(screen.getByRole('button', { name: 'Previous' }));
  expect(onSetPage).toHaveBeenCalledOnce();
});

it('renders scale as a percentage and reports zoom and reset actions', () => {
  const actions = { onZoomIn: vi.fn(), onZoomOut: vi.fn(), onResetZoom: vi.fn() };
  render(
    <ZoomControls scale={1.25} canZoomIn canZoomOut={false} {...actions}
      zoomInLabel="Enlarge" zoomOutLabel="Reduce" resetLabel="Reset" />,
  );
  expect(screen.getByRole('button', { name: 'Reduce' })).toBeDisabled();
  fireEvent.click(screen.getByRole('button', { name: 'Enlarge' }));
  fireEvent.click(screen.getByRole('button', { name: /125%.*Reset/ }));
  expect(actions.onZoomIn).toHaveBeenCalledOnce();
  expect(actions.onResetZoom).toHaveBeenCalledOnce();
});
