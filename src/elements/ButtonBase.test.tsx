import { createRef, type ReactElement, type SyntheticEvent } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Button } from '@/components/Button.js';
import { ButtonBase } from './ButtonBase.js';
import { Chip } from '@/components/Chip.js';
import { Glyph } from '@/components/Glyph.js';
import { IconButton } from '@/components/IconButton.js';
import { MenuItem } from '@/components/MenuItem.js';
import { SearchIcon } from '@/elements/icons/index.js';
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from '@/elements/DropdownMenu/index.js';
import { PillToggle } from '@/components/PillToggle.js';

it('forwards the button ref and supports keyboard activation and native disabled controls', async () => {
  const ref = createRef<HTMLButtonElement>();
  const onClick = vi.fn();
  const user = userEvent.setup();
  render(<>
    <ButtonBase ref={ref} onClick={onClick}>Select</ButtonBase>
    <ButtonBase aria-disabled onClick={onClick}>Unavailable</ButtonBase>
    <ButtonBase disabled onClick={onClick}>Busy</ButtonBase>
    <ButtonBase type="submit">Save</ButtonBase>
  </>);
  expect(ref.current).toHaveAttribute('type', 'button');
  expect(screen.getByText('Save')).toHaveAttribute('type', 'submit');
  await user.tab();
  expect(ref.current).toHaveFocus();
  await user.keyboard('{Enter}');
  await user.click(screen.getByText('Unavailable'));
  await user.click(screen.getByText('Busy'));
  expect(onClick).toHaveBeenCalledOnce();
});

it.each<[string, (activate: () => void) => ReactElement]>([
  ['Button', (activate) => <Button aria-disabled type="submit" onClick={activate}>Save</Button>],
  ['Chip', (activate) => <Chip aria-disabled="true" type="submit" onClick={activate}>Draft</Chip>],
  ['Glyph', (activate) => <Glyph aria-disabled type="submit" label="Bold" onClick={activate}>B</Glyph>],
  ['IconButton', (activate) => <IconButton aria-disabled type="submit" icon={SearchIcon} label="Find" onClick={activate} />],
  ['MenuItem', (activate) => <MenuItem aria-disabled label="Rename" type="submit" onClick={activate} />],
  ['PillToggle', (activate) => <PillToggle aria-disabled label="Guides" type="submit" on={false} onToggle={activate} />],
])('%s stays focusable when aria-disabled and blocks keyboard, pointer and form actions', async (_, control) => {
  const user = userEvent.setup();
  const activate = vi.fn();
  const submit = vi.fn((event: SyntheticEvent) => event.preventDefault());
  const parentClick = vi.fn();
  render(<form onClick={parentClick} onSubmit={submit}>{control(activate)}</form>);

  const button = screen.queryByRole('button') ?? screen.getByRole('switch');
  await user.tab();
  expect(button).toHaveFocus();
  expect(button).toHaveAttribute('aria-disabled', 'true');
  await user.keyboard('{Enter}[Space]');
  await user.click(button);
  expect(activate).not.toHaveBeenCalled();
  expect(submit).not.toHaveBeenCalled();
  expect(parentClick).not.toHaveBeenCalled();
});

it.each([
  ['Button', Button],
  ['MenuItem', MenuItem],
] as const)('a disabled %s link skips tab navigation and blocks its own click handler', async (_, Control) => {
  const user = userEvent.setup();
  const follow = vi.fn();
  render(<>
    <Control asChild disabled><a href="#settings" onClick={follow}>Settings</a></Control>
    <a href="#help">Help</a>
  </>);
  const settings = screen.getByRole('link', { name: 'Settings' });
  expect(settings).toHaveAttribute('aria-disabled', 'true');
  expect(settings).not.toHaveAttribute('type');
  await user.tab();
  expect(screen.getByRole('link', { name: 'Help' })).toHaveFocus();
  await user.click(settings);
  settings.focus();
  await user.keyboard('{Enter}');
  expect(follow).not.toHaveBeenCalled();
});

it('stays discoverable without opening an aria-disabled dropdown on key or pointer down', async () => {
  const user = userEvent.setup();
  const onOpenChange = vi.fn();
  render(
    <DropdownMenu open={false} onOpenChange={onOpenChange}>
      <DropdownMenuTrigger asChild>
        <Button aria-disabled>Actions</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent><DropdownMenuItem>Rename</DropdownMenuItem></DropdownMenuContent>
    </DropdownMenu>,
  );
  const trigger = screen.getByRole('button', { name: 'Actions' });
  await user.tab();
  expect(trigger).toHaveFocus();
  await user.keyboard('{Enter}[Space]{ArrowDown}');
  await user.click(trigger);
  expect(onOpenChange).not.toHaveBeenCalled();
});
