import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, expect, it, vi } from 'vitest';
import { BookOpen, List } from './icons/index.js';
import { Dialog } from './dialog.js';
import { Popover } from './popover.js';
import { TooltipProvider } from './tooltip.js';
import { SheetMenuGroup } from './SheetMenuGroup.js';
import { SheetMenuLink } from './SheetMenuLink.js';
import { FocusLink } from './FocusLink.js';
import { MobileTabBar } from './MobileTabBar.js';
import { PopoverMenuItem } from './PopoverMenuItem.js';
import { QuickLink } from './QuickLink.js';
import { QuickSettingRow } from './QuickSettingRow.js';
import { TabLink } from './TabLink.js';

afterEach(() => { vi.unstubAllGlobals(); });

it('distinguishes destinations from actions in the phone tab bar', () => {
  const onClick = vi.fn();
  render(
    <MemoryRouter>
      <MobileTabBar label="Browse" items={[
        { key: 'read', label: 'Read', icon: BookOpen, active: true, href: '/read' },
        { key: 'more', label: 'More', icon: List, active: false, onClick },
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
        <TabLink active compact icon={BookOpen} label="Read" to="/read" />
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
        <QuickLink to="/prefs" label="Settings" kbd="Comma" />
      </Popover>
    </MemoryRouter>,
  );
  expect(Boolean(screen.queryByText('Plus'))).toBe(!matches);
  expect(Boolean(screen.queryByText('Comma'))).toBe(!matches);
  fireEvent.click(screen.getByRole('link', { name: 'Settings' }));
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
  fireEvent.click(screen.getByText('Publish'));
  expect(onClick).not.toHaveBeenCalled();
  fireEvent.click(screen.getByRole('button', { name: /Drafts/ }));
  expect(onClick).toHaveBeenCalledOnce();
});

it('uses shared action names in compact navigation and phone tabs', () => {
  const onClick = vi.fn();
  render(
    <MemoryRouter>
      <TooltipProvider>
        <TabLink active compact icon="read" label="Read" to="/read" />
        <MobileTabBar label="Browse" items={[
          { key: 'more', label: 'Options', icon: 'more', active: false, onClick },
        ]} />
      </TooltipProvider>
    </MemoryRouter>,
  );
  expect(screen.getByRole('link').querySelector('svg')).toHaveClass('lucide-book-open');
  const more = screen.getByRole('button', { name: 'Options' });
  expect(more.querySelector('svg')).toHaveClass('lucide-more-horizontal');
  fireEvent.click(more);
  expect(onClick).toHaveBeenCalledOnce();
});
