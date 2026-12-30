import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, expect, it, vi } from 'vitest';
import { Dialog } from '@/components/Dialog/index.js';
import { Popover } from '@/elements/Popover/index.js';
import { TooltipProvider } from '@/elements/Tooltip/index.js';
import { SheetMenuGroup } from './SheetMenuGroup.js';
import { SheetMenuLink } from './SheetMenuLink.js';
import { FocusLink } from './FocusLink.js';
import { MobileTabBar } from './MobileTabBar.js';
import { PopoverMenuItem } from './PopoverMenuItem.js';
import { QuickLink } from './QuickLink.js';
import { QuickSettingRow } from './QuickSettingRow.js';
import { ArrowRightIcon, BookOpenIcon, EllipsisIcon, ListIcon } from '@/elements/icons/index.js';
import { TabLink } from './TabLink.js';

afterEach(() => { vi.unstubAllGlobals(); });

it('distinguishes destinations from actions in the phone tab bar', () => {
  const onClick = vi.fn();
  render(
    <MemoryRouter>
      <MobileTabBar label="Browse" items={[
        { key: 'read', label: 'Read', icon: BookOpenIcon, active: true, href: '/read' },
        { key: 'more', label: 'More', icon: ListIcon, active: false, onClick },
      ]} />
    </MemoryRouter>,
  );
  expect(screen.getByRole('navigation', { name: 'Browse' })).toBeVisible();
  expect(screen.getByRole('link', { name: 'Read' })).toHaveAttribute('aria-current', 'page');
  fireEvent.click(screen.getByRole('button', { name: 'More', pressed: false }));
  expect(onClick).toHaveBeenCalledOnce();
});

it('preserves labels and destinations in icon-only navigation', () => {
  render(
    <MemoryRouter>
      <TooltipProvider>
        <FocusLink to="/full" label="Exit focus" focused />
        <TabLink active compact icon={BookOpenIcon} label="Read" to="/read" />
      </TooltipProvider>
    </MemoryRouter>,
  );
  expect(screen.getByRole('link', { name: 'Exit focus' })).toHaveAttribute('href', '/full');
  expect(screen.getByRole('link', { name: 'Read' })).toHaveAttribute('aria-current', 'page');
});

it('closes the sheet on internal navigation and preserves external destinations', () => {
  const onOpenChange = vi.fn();
  render(
    <MemoryRouter>
      <Dialog defaultOpen onOpenChange={onOpenChange}>
        <SheetMenuGroup label="Info">
          <SheetMenuLink label="Details" to="/details" />
          <SheetMenuLink label="Help" href="https://example.com" />
        </SheetMenuGroup>
      </Dialog>
    </MemoryRouter>,
  );
  expect(screen.getByRole('link', { name: 'Help' })).toHaveAttribute('href', 'https://example.com');
  fireEvent.click(screen.getByRole('link', { name: 'Details' }));
  expect(onOpenChange).toHaveBeenCalledWith(false);
});

it.each([true, false])('adapts keyboard hints to coarse pointer = %s', (matches) => {
  vi.stubGlobal('matchMedia', () => ({ matches, addEventListener: vi.fn(), removeEventListener: vi.fn() }));
  const onOpenChange = vi.fn();
  render(
    <MemoryRouter>
      <Popover defaultOpen onOpenChange={onOpenChange}>
        <QuickSettingRow label="Zoom" hint="Plus"><button>100%</button></QuickSettingRow>
        <QuickLink to="/prefs" label="Settings" icon={ArrowRightIcon} kbd="Comma" />
      </Popover>
    </MemoryRouter>,
  );
  expect(Boolean(screen.queryByText('Plus'))).toBe(!matches);
  expect(Boolean(screen.queryByText('Comma'))).toBe(!matches);
  const settings = screen.getByRole('link', { name: 'Settings' });
  expect(settings.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
  fireEvent.click(settings);
  expect(onOpenChange).toHaveBeenCalledWith(false);
});

it('enables only actionable menu items', () => {
  const onClick = vi.fn();
  render(
    <MemoryRouter>
      <Popover>
        <PopoverMenuItem href="/tools">Tools</PopoverMenuItem>
        <PopoverMenuItem disabled onClick={onClick}>Publish</PopoverMenuItem>
        <PopoverMenuItem onClick={onClick} badge={2}>Drafts</PopoverMenuItem>
      </Popover>
    </MemoryRouter>,
  );
  expect(screen.getByRole('link', { name: 'Tools' })).toHaveAttribute('href', '/tools');
  expect(screen.getByRole('button', { name: 'Publish' })).toBeDisabled();
  fireEvent.click(screen.getByText('Publish'));
  expect(onClick).not.toHaveBeenCalled();
  fireEvent.click(screen.getByRole('button', { name: /Drafts/ }));
  expect(onClick).toHaveBeenCalledOnce();
});

it('exposes the current compact link and activates the selected phone tab', () => {
  const onClick = vi.fn();
  render(
    <MemoryRouter>
      <TooltipProvider>
        <TabLink active compact icon={BookOpenIcon} label="Read" to="/read" />
        <MobileTabBar label="Browse" items={[
          { key: 'more', label: 'Options', icon: EllipsisIcon, active: false, onClick },
        ]} />
      </TooltipProvider>
    </MemoryRouter>,
  );
  expect(screen.getByRole('link', { name: 'Read', current: 'page' })).toHaveAttribute('href', '/read');
  const more = screen.getByRole('button', { name: 'Options' });
  fireEvent.click(more);
  expect(onClick).toHaveBeenCalledOnce();
});
