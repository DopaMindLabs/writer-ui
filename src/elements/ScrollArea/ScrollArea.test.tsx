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
});
