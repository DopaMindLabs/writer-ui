import { DialogClose } from '@/elements/Dialog/index.js';
import { Link } from '@/elements/Link.js';

type Destination = { to: string } | { href: string };

export const SheetMenuLink = ({ label, ...destination }: Destination & { label: string }) => (
  <li>
    <DialogClose asChild>
      <Link
        {...destination}
        className="flex w-full items-center border-b border-rule-s px-1 py-3 text-field text-ink hover:bg-paper-2"
      >
        {label}
      </Link>
    </DialogClose>
  </li>
);
