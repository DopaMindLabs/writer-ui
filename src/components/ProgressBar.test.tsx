import { render, screen } from '@testing-library/react';
import { ProgressBar } from './ProgressBar.js';

it('announces how far along the work is', () => {
  const { container } = render(<ProgressBar label="Time used" value={8} max={11} valueText="8 of 11 minutes" />);
  const bar = screen.getByRole('progressbar', { name: 'Time used' });
  expect(bar).toHaveAttribute('aria-valuetext', '8 of 11 minutes');
  expect(bar).toHaveAttribute('max', '11');
  expect(container).toMatchSnapshot();
});
