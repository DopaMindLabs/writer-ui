import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Checkbox } from './Checkbox.js';
import { Input } from './Input.js';
import { SearchField } from './SearchField.js';
import { Select } from './Select.js';
import { TextArea } from '@/elements/TextArea.js';
import { TextField } from './TextField.js';

const options = [
  { label: 'Light', value: 'light' },
  { label: 'Dark', value: 'dark' },
];

it('keeps unavailable fields in the tab order without accepting edits or clearing the search', async () => {
  const user = userEvent.setup();
  const onChange = vi.fn();
  const fields = { 'aria-disabled': true, onChange, defaultValue: 'Notes' };
  render(<>
    <Input aria-label="Title" {...fields} />
    <TextField aria-label="Author" {...fields} />
    <TextArea aria-label="Summary" {...fields} />
    <SearchField aria-label="Search" {...fields} aria-disabled="true" clearLabel="Clear" />
  </>);

  for (const name of ['Title', 'Author', 'Summary', 'Search']) {
    await user.tab();
    const field = screen.getByLabelText(name);
    expect(field).toHaveFocus();
    await user.keyboard('X{Backspace}');
    expect(field).toHaveValue('Notes');
  }
  expect(screen.queryByRole('button', { name: 'Clear' })).not.toBeInTheDocument();
  expect(onChange).not.toHaveBeenCalled();
});

it('blocks changes to aria-disabled choices from labels, clicks and keyboard actions', async () => {
  const user = userEvent.setup();
  const onChange = vi.fn();
  render(<>
    <Checkbox label="Autosave" aria-disabled onChange={onChange} />
    <Select aria-label="Theme" aria-disabled options={options} onChange={onChange} />
  </>);
  const autosave = screen.getByRole('checkbox', { name: 'Autosave' });
  await user.tab();
  expect(autosave).toHaveFocus();
  await user.keyboard('[Space]');
  await user.click(screen.getByText('Autosave'));
  await user.click(autosave);
  expect(autosave).not.toBeChecked();
  await user.tab();
  const theme = screen.getByRole('combobox', { name: 'Theme' });
  expect(theme).toHaveFocus();
  await user.keyboard('{ArrowDown}');
  expect(theme).toHaveValue('light');
  expect(onChange).not.toHaveBeenCalled();
});

it('reports the edited value once while keeping native change events available', async () => {
  const user = userEvent.setup();
  const onValueChange = vi.fn();
  const onChange = vi.fn();
  const events = { onValueChange, onChange };
  render(<>
    <TextField aria-label="Title" {...events} />
    <TextArea aria-label="Summary" {...events} />
    <Select aria-label="Theme" options={options} {...events} />
  </>);
  await user.type(screen.getByLabelText('Title'), 'A');
  await user.type(screen.getByLabelText('Summary'), 'B');
  await user.selectOptions(screen.getByLabelText('Theme'), 'dark');
  expect(onValueChange.mock.calls).toEqual([['A'], ['B'], ['dark']]);
  expect(onChange).toHaveBeenCalledTimes(3);
});

it('reports clearing a search as a value change and returns focus to the field', async () => {
  const user = userEvent.setup();
  const onValueChange = vi.fn();
  render(<SearchField aria-label="Search" defaultValue="title" clearLabel="Clear" onValueChange={onValueChange} />);
  await user.click(screen.getByRole('button', { name: 'Clear' }));
  expect(onValueChange.mock.calls).toEqual([['']]);
  expect(screen.getByRole('searchbox')).toHaveFocus();
});
