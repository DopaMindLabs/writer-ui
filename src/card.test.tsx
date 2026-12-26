import { render } from '@testing-library/react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from './card';

describe('Card', () => {
  it('renders full card composition', () => {
    const { container } = render(
      <Card>
        <CardHeader>
          <CardTitle>Title here</CardTitle>
          <CardDescription>Description text</CardDescription>
        </CardHeader>
        <CardContent>Some content</CardContent>
        <CardFooter>Footer slot</CardFooter>
      </Card>,
    );
    expect(container).toMatchSnapshot();
  });
});
