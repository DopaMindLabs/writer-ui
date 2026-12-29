import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Swatch } from './Swatch.js';

it('exposes the colour name and selected state independently of the fill', async () => {
  const select = vi.fn();
  render(<>
    <Swatch colour="transparent" label="Clear" selected={false} onSelect={select} />
    <Swatch colour="red" label="Red" selected disabled onSelect={select} />
  </>);
  await userEvent.click(screen.getByRole('button', { name: 'Clear', pressed: false }));
  expect(select).toHaveBeenCalledOnce();
  const red = screen.getByRole('button', { name: 'Red', pressed: true });
  await userEvent.click(red);
  expect(select).toHaveBeenCalledTimes(1);
});
