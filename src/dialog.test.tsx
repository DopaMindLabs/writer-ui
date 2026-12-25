import { render } from '@testing-library/react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from './dialog';

describe('Dialog', () => {
  it('renders content via portal when open', () => {
    const { getByText, getByRole } = render(
      <Dialog open>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirm</DialogTitle>
            <DialogDescription>desc body</DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>,
    );
    expect(getByText('Confirm')).toBeInTheDocument();
    expect(getByText('desc body')).toBeInTheDocument();
    expect(getByRole('dialog')).toBeInTheDocument();
  });
});
