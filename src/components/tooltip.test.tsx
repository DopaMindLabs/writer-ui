import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from './tooltip';

it('describes the focused control and dismisses its tooltip with Escape', async () => {
  const user = userEvent.setup();
  render(
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild><button type="button">Save</button></TooltipTrigger>
        <TooltipContent>Save your changes</TooltipContent>
      </Tooltip>
    </TooltipProvider>,
  );
  await user.tab();
  expect(await screen.findByRole('tooltip')).toHaveTextContent('Save your changes');
  await user.keyboard('{Escape}');
  expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Save' })).toHaveFocus();
});

describe('Tooltip', () => {
  it('renders closed trigger inside provider', () => {
    const { container } = render(
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <button type="button">hover me</button>
          </TooltipTrigger>
          <TooltipContent>tooltip text</TooltipContent>
        </Tooltip>
      </TooltipProvider>,
    );
    expect(container).toMatchSnapshot();
  });
});
