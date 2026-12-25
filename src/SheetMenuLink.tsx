import { DialogPrimitiveClose } from './dialog.primitives.js';
import { Link } from './Link.js';

type Destination = { to: string } | { href: string };

export const SheetMenuLink = ({ label, ...destination }: Destination & { label: string }) => (
  <li>
    <DialogPrimitiveClose asChild>
      <Link
        {...destination}
        className="flex w-full items-center border-b border-rule/60 px-1 py-3 text-[14px] text-ink hover:bg-paper-2"
      >
        {label}
      </Link>
    </DialogPrimitiveClose>
  </li>
);
