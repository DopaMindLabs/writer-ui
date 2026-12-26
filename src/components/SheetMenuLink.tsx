import { DialogPrimitiveClose } from '@/components/Dialog/Dialog.primitives.js';
import { Link } from './Link.js';

type Destination = { to: string } | { href: string };

export const SheetMenuLink = ({ label, ...destination }: Destination & { label: string }) => (
  <li>
    <DialogPrimitiveClose asChild>
      <Link
        {...destination}
        className="flex w-full items-center border-b border-rule-s px-1 py-3 text-field text-ink hover:bg-paper-2"
      >
        {label}
      </Link>
    </DialogPrimitiveClose>
  </li>
);
