import userEvent from '@testing-library/user-event';
import { render } from '@testing-library/react';
import { ScrollArea } from './ScrollArea.js';

describe('ScrollArea', () => {
  it('renders with content', () => {
    const { container } = render(
      <ScrollArea className="h-32 w-32">
        <div style={{ height: 400 }}>
          <p>line 1</p>
          <p>line 2</p>
        </div>
      </ScrollArea>,
    );
    expect(container).toMatchSnapshot();
  });

  it('puts keyboard focus on the scrolling viewport', async () => {
    const user = userEvent.setup();
    const { getByText } = render(<ScrollArea><p>Chapter</p></ScrollArea>);
    await user.tab();
    expect(getByText('Chapter').closest('[data-radix-scroll-area-viewport]')).toHaveFocus();
  });
});
