// Shared so the floating panel (Content) and the nested submenu panel
// (SubContent) stay visually identical — one grammar for every menu surface.
export const panelClass =
  'z-50 min-w-[10rem] overflow-hidden border border-rule bg-paper p-1 text-ink shadow-overlay-popover data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95';

// Shared so a selectable item (Item) and a submenu opener (SubTrigger) read the
// same. SubTrigger adds the open-state highlight on top of this.
export const itemClass =
  'relative flex cursor-pointer select-none items-center gap-2 px-2 py-1.5 text-sm outline-none transition-colors focus:bg-paper-2 focus:text-ink data-[disabled]:pointer-events-none data-[disabled]:opacity-50';
