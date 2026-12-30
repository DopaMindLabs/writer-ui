import userEvent from '@testing-library/user-event';
import { render, screen } from '@testing-library/react';
import { Panel } from './Panel.js';

it('is named by its title and closes from the header', async () => {
  const user = userEvent.setup();
  const onClose = vi.fn();
  const { container } = render(
    <Panel title="Highlights" closeLabel="Close" onClose={onClose} footer={<button>Export</button>}>
      Three highlights
    </Panel>,
  );
  expect(screen.getByRole('region', { name: 'Highlights' })).toHaveTextContent('Three highlights');
  await user.click(screen.getByRole('button', { name: 'Close' }));
  expect(onClose).toHaveBeenCalledOnce();
  expect(container).toMatchSnapshot();
});

it('keeps its name when tabs take the place of the title', () => {
  render(<Panel title="Contents and pages" tabs="Contents" closeLabel="Close" onClose={vi.fn()}>Chapter one</Panel>);
  expect(screen.getByRole('region', { name: 'Contents and pages' })).toBeInTheDocument();
});
