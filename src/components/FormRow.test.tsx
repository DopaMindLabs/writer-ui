import { render } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { FormRow } from './FormRow.js';
import { RadioRow } from './RadioRow.js';
import { Select } from './Select.js';
import { TextField } from './TextField.js';

describe('FormRow', () => {
  describe('rendering', () => {
    it('should render the label text', () => {
      const { getByTestId } = render(
        <FormRow data-testid="fr" label="Document name" htmlFor="doc">
          <TextField data-testid="fr-input" id="doc" />
        </FormRow>,
      );
      expect(getByTestId('fr-label')).toHaveTextContent('Document name');
    });

    it('should associate the label with the control via htmlFor', () => {
      const { getByTestId } = render(
        <FormRow data-testid="fr" label="Name" htmlFor="doc-name">
          <TextField id="doc-name" />
        </FormRow>,
      );
      expect(getByTestId('fr-label')).toHaveAttribute('for', 'doc-name');
    });

    it('should render the control passed as children', () => {
      const { getByTestId } = render(
        <FormRow data-testid="fr" label="Name">
          <TextField data-testid="fr-input" placeholder="title" />
        </FormRow>,
      );
      expect(getByTestId('fr-input')).toHaveAttribute('placeholder', 'title');
    });
  });

  describe('variants', () => {
    it('should not render the hint when none is provided', () => {
      const { queryByTestId } = render(
        <FormRow data-testid="fr" label="Name">
          <TextField />
        </FormRow>,
      );
      expect(queryByTestId('fr-hint')).toBeNull();
    });

    it('should render the hint when provided', () => {
      const { getByTestId } = render(
        <FormRow
          data-testid="fr"
          label="Name"
          hint="Visible to collaborators."
        >
          <TextField />
        </FormRow>,
      );
      expect(getByTestId('fr-hint')).toHaveTextContent(
        'Visible to collaborators.',
      );
    });

    it('should not render the error when none is provided', () => {
      const { queryByTestId } = render(
        <FormRow data-testid="fr" label="Name">
          <TextField />
        </FormRow>,
      );
      expect(queryByTestId('fr-error')).toBeNull();
    });

    it('should render the error with a role=alert when provided', () => {
      const { getByTestId } = render(
        <FormRow data-testid="fr" label="Name" error="Name is required">
          <TextField />
        </FormRow>,
      );
      const err = getByTestId('fr-error');
      expect(err).toHaveAttribute('role', 'alert');
      expect(err).toHaveTextContent('Name is required');
    });

    it('should render both hint and error together', () => {
      const { getByTestId } = render(
        <FormRow
          data-testid="fr"
          label="Name"
          hint="Visible to others."
          error="Required"
        >
          <TextField />
        </FormRow>,
      );
      expect(getByTestId('fr-hint')).toHaveTextContent('Visible to others.');
      expect(getByTestId('fr-error')).toHaveTextContent('Required');
    });
  });

  describe('aria-describedby', () => {
    it('links the control to the hint and error via aria-describedby', () => {
      const { getByTestId } = render(
        <FormRow
          data-testid="fr"
          label="Name"
          hint="Visible to others."
          error="Required"
        >
          <TextField data-testid="fr-input" />
        </FormRow>,
      );
      const describedBy =
        getByTestId('fr-input').getAttribute('aria-describedby') ?? '';
      const ids = describedBy.split(' ').filter(Boolean);
      expect(ids).toContain(getByTestId('fr-hint').id);
      expect(ids).toContain(getByTestId('fr-error').id);
    });

    it('does not set aria-describedby when there is no hint or error', () => {
      const { getByTestId } = render(
        <FormRow data-testid="fr" label="Name">
          <TextField data-testid="fr-input" />
        </FormRow>,
      );
      expect(getByTestId('fr-input')).not.toHaveAttribute('aria-describedby');
    });
  });

  describe('snapshot', () => {
    it('should match the snapshot across all variants', () => {
      const { container } = render(
        <div>
          <FormRow data-testid="fr-snap-min" label="Name">
            <TextField />
          </FormRow>
          <FormRow data-testid="fr-snap-hint" label="Name" hint="Visible">
            <TextField />
          </FormRow>
          <FormRow data-testid="fr-snap-err" label="Name" error="Required">
            <TextField error />
          </FormRow>
          <FormRow
            data-testid="fr-snap-full"
            label="Name"
            hint="Visible"
            error="Required"
          >
            <TextField error />
          </FormRow>
        </div>,
      );
      expect(container).toMatchSnapshot();
    });
  });

  it('associates labels with fields, preserving existing IDs and descriptions', async () => {
    const user = userEvent.setup();
    const { getByRole, getByText } = render(
      <>
        <p id="external">Private</p>
        <FormRow label="Name" hint="Use letters" error="Required">
          <TextField aria-describedby="external" />
        </FormRow>
        <FormRow label="Theme"><Select id="theme" options={[]} /></FormRow>
        <FormRow label="Appearance">
          <RadioRow name="appearance" value="day" options={[{ value: 'day', label: 'Day' }]} onChange={vi.fn()} />
        </FormRow>
      </>,
    );
    const field = getByRole('textbox', { name: 'Name' });
    await user.click(getByText('Name'));
    expect(field).toHaveFocus();
    expect(field).toHaveAccessibleDescription('Private Use letters Required');
    expect(field).toBeInvalid();
    expect(getByRole('combobox', { name: 'Theme' })).toHaveAttribute('id', 'theme');
    expect(getByRole('radiogroup', { name: 'Appearance' })).toBeInTheDocument();
  });

  it('keeps an explicit label target on a field inside a wrapper', async () => {
    const user = userEvent.setup();
    const { getByRole, getByText } = render(
      <FormRow label="Project name" htmlFor="project">
        <div>
          <TextField id="project" />
        </div>
      </FormRow>,
    );
    await user.click(getByText('Project name'));
    expect(getByRole('textbox', { name: 'Project name' })).toHaveFocus();
  });
});
